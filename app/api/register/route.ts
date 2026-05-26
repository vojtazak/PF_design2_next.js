import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Only initialize if the key exists to avoid crashing on module load
let resend: Resend | null = null;
const getResend = () => {
  if (!resend) {
    const key = process.env.RESEND_API_KEY;
    if (key) {
      resend = new Resend(key);
    }
  }
  return resend;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, subject, message, workshopTitle, workshopDate, organizerEmail } = body;

    const resendClient = getResend();
    
    const primaryEmail = organizerEmail || 'vojta.zaku@gmail.com';
    const fallbackEmail = process.env.ADMIN_EMAIL || 'vojta.zaku@gmail.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    if (!resendClient) {
      // In development/preview without keys we can just mock success
      console.warn("RESEND_API_KEY is not set. Mocking email send:");
      console.log(`To: ${primaryEmail}\nFrom: ${email}\nSubject: ${subject}\nMessage:\n${message}`);
      return NextResponse.json({ success: true, mocked: true });
    }

    const sendEmail = async (target: string) => {
      return await resendClient.emails.send({
        from: `Workshop <${fromEmail}>`, // Resend standard testing from address, requires verified domain in prod
        to: [target],
        subject: subject || `Nová přihláška: ${workshopTitle}`,
        html: `
          <h2>Nová přihláška na workshop</h2>
          <p><strong>Workshop:</strong> ${workshopTitle}</p>
          <p><strong>Termín:</strong> ${workshopDate}</p>
          <p><strong>E-mail účastníka:</strong> ${email}</p>
          <hr />
          <h3>Zpráva:</h3>
          <p>${message.replace(/\n/g, '<br />')}</p>
        `,
      });
    };

    // We try to send an email to the organizer first
    let result = await sendEmail(primaryEmail);

    // If it fails (e.g. because of Resend free-tier unverified domain restrictions), try fallback
    if (result.error && primaryEmail !== fallbackEmail) {
      console.warn(`Failed to send to organizer ${primaryEmail}, trying fallback ${fallbackEmail}...`, result.error);
      result = await sendEmail(fallbackEmail);
    }

    if (result.error) {
       console.error('Error sending registration email:', result.error);
       return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error) {
    console.error('Error sending registration email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
