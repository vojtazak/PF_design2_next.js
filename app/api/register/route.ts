import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { isWorkshopFull } from '@/lib/spots';
import { canUpdateSpots, getWorkshop, releaseSpot, reserveSpot } from '@/lib/workshops-server';

const DEFAULT_ADMIN_EMAIL = 'vojta.zaku@gmail.com';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isText = (value: unknown, maxLength: number): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;

const errorResponse = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let reservedId: string | null = null;

  try {
    const body = await req.json().catch(() => null);
    const { workshopId, email, subject, message } = body ?? {};

    if (
      !isText(workshopId, 128) || !/^[\w-]+$/.test(workshopId) ||
      !isText(email, 254) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      !isText(subject, 200) ||
      !isText(message, 5000)
    ) {
      return errorResponse('Invalid registration', 400);
    }

    // The recipient and workshop details come from the database, never from the request.
    const workshop = await getWorkshop(workshopId);
    if (!workshop) return errorResponse('Workshop not found', 404);
    if (isWorkshopFull(workshop.spots)) return errorResponse('Workshop is full', 409);

    const fallbackEmail = process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL;
    const primaryEmail = workshop.organizerEmail || fallbackEmail;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    const key = process.env.RESEND_API_KEY;
    if (!key) {
      if (process.env.NODE_ENV === 'production') {
        console.error('RESEND_API_KEY is not set, registration was not sent.');
        return errorResponse('Email is not configured', 503);
      }
      console.warn(`RESEND_API_KEY is not set. Mocking email to ${primaryEmail}:\n${subject}\n${message}`);
      return NextResponse.json({ success: true, mocked: true });
    }

    // A problem with the counter must not lose the registration: send it and tell the organizer.
    let spotsUpdated = false;
    if (canUpdateSpots()) {
      try {
        if (!(await reserveSpot(workshopId))) return errorResponse('Workshop is full', 409);
        reservedId = workshopId;
        spotsUpdated = true;
      } catch (error) {
        console.error('Could not update workshop spots:', error);
      }
    } else {
      console.error('FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY are not set, spots were not updated.');
    }

    const resend = new Resend(key);
    const sendEmail = (target: string) =>
      resend.emails.send({
        from: `Workshop <${fromEmail}>`, // Resend standard testing from address, requires verified domain in prod
        to: [target],
        subject: subject.replace(/\s+/g, ' ').trim(),
        html: `
          <h2>Nová přihláška na workshop</h2>
          <p><strong>Workshop:</strong> ${escapeHtml(workshop.title)}</p>
          <p><strong>Termín:</strong> ${escapeHtml(workshop.date)}</p>
          <p><strong>E-mail účastníka:</strong> ${escapeHtml(email)}</p>
          ${spotsUpdated ? '' : '<p><strong>Pozor:</strong> počet volných míst se nepodařilo automaticky snížit, upravte ho prosím v administraci.</p>'}
          <hr />
          <h3>Zpráva:</h3>
          <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        `,
      });

    // We try to send an email to the organizer first
    let result = await sendEmail(primaryEmail);

    // If it fails (e.g. because of Resend free-tier unverified domain restrictions), try fallback
    if (result.error && primaryEmail !== fallbackEmail) {
      console.warn(`Failed to send to organizer ${primaryEmail}, trying fallback ${fallbackEmail}...`, result.error);
      result = await sendEmail(fallbackEmail);
    }
    if (result.error) throw result.error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing registration:', error);
    if (reservedId) {
      await releaseSpot(reservedId).catch((e) => console.error('Could not give the spot back:', e));
    }
    return errorResponse('Failed to send registration', 500);
  }
}
