// Server-only access to Firestore over its REST API. Never import this from a client component.
// REST is used instead of firebase-admin so that it runs on any host, including Cloudflare Workers.
import { createSign } from 'node:crypto';
import firebaseConfig from '../firebase-applet-config.json';
import { adjustSpots, isWorkshopFull } from './spots';

const DOCUMENTS_PATH = `projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
const DOCUMENTS_URL = `https://firestore.googleapis.com/v1/${DOCUMENTS_PATH}`;
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const MAX_ATTEMPTS = 5;

export interface Workshop {
  title: string;
  date: string;
  spots: string;
  organizerEmail: string;
  updateTime: string;
}

export const canUpdateSpots = () =>
  Boolean(process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;

  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({
    iss: process.env.FIREBASE_CLIENT_EMAIL,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  // Hosting dashboards usually store the key on one line with literal "\n".
  const privateKey = process.env.FIREBASE_PRIVATE_KEY!.replace(/\\n/g, '\n');
  const signature = createSign('RSA-SHA256').update(unsigned).sign(privateKey).toString('base64url');

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    cache: 'no-store',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Google token request failed: ${res.status} ${await res.text()}`);
  const { access_token, expires_in } = await res.json();
  cachedToken = { value: access_token, expiresAt: Date.now() + (expires_in - 60) * 1000 };
  return cachedToken.value;
}

/** Workshops are publicly readable, so this needs no service account. */
export async function getWorkshop(id: string): Promise<Workshop | null> {
  const res = await fetch(`${DOCUMENTS_URL}/workshops/${id}?key=${firebaseConfig.apiKey}`, { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore read failed: ${res.status} ${await res.text()}`);
  const { fields = {}, updateTime } = await res.json();
  const text = (name: string): string => fields[name]?.stringValue ?? '';
  return {
    title: text('title'),
    date: text('date'),
    spots: text('spots'),
    organizerEmail: text('organizerEmail'),
    updateTime,
  };
}

/**
 * Changes the free-place count by `delta`. Returns false if a place was requested but none is left.
 * The write only succeeds if nobody changed the workshop since we read it; otherwise we re-read
 * and retry, so simultaneous registrations can't take the same place.
 */
async function changeSpots(id: string, delta: 1 | -1): Promise<boolean> {
  const token = await getAccessToken();
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const workshop = await getWorkshop(id);
    if (!workshop) throw new Error(`Workshop ${id} not found`);
    if (delta < 0 && isWorkshopFull(workshop.spots)) return false;

    const spots = adjustSpots(workshop.spots, delta);
    if (spots === workshop.spots) return true; // No number to count, e.g. "Volná místa"

    const res = await fetch(`${DOCUMENTS_URL}:commit`, {
      method: 'POST',
      cache: 'no-store',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        writes: [{
          update: {
            name: `${DOCUMENTS_PATH}/workshops/${id}`,
            fields: { spots: { stringValue: spots } },
          },
          updateMask: { fieldPaths: ['spots'] },
          currentDocument: { updateTime: workshop.updateTime },
        }],
      }),
    });
    if (res.ok) return true;

    const error = await res.text();
    if (!/FAILED_PRECONDITION|ABORTED/.test(error)) {
      throw new Error(`Firestore update failed: ${res.status} ${error}`);
    }
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 100 * (attempt + 1)));
  }
  throw new Error(`Could not update spots of workshop ${id}: too many simultaneous changes`);
}

export const reserveSpot = (id: string) => changeSpots(id, -1);
export const releaseSpot = (id: string) => changeSpots(id, 1);
