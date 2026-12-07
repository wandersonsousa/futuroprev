import { cert, getApp, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

function readEnv(name: string): string {
  const fromProcess = process.env[name];
  if (typeof fromProcess === 'string' && fromProcess.trim()) {
    return fromProcess.trim();
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const fromMeta = metaEnv?.[name];
  return typeof fromMeta === 'string' ? fromMeta.trim() : '';
}

function normalizePrivateKey(raw: string): string {
  let key = raw.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  return key.replace(/\\n/g, '\n');
}

function loadServiceAccount(): ServiceAccount {
  const rawJson = readEnv('FIREBASE_SERVICE_ACCOUNT_JSON');
  if (rawJson) {
    const parsed = JSON.parse(rawJson) as Record<string, string>;
    return {
      projectId: parsed.project_id || parsed.projectId,
      clientEmail: parsed.client_email || parsed.clientEmail,
      privateKey: normalizePrivateKey(parsed.private_key || parsed.privateKey || ''),
    };
  }

  const projectId = readEnv('FIREBASE_PROJECT_ID');
  const clientEmail = readEnv('FIREBASE_CLIENT_EMAIL');
  const privateKey = normalizePrivateKey(readEnv('FIREBASE_PRIVATE_KEY'));

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      'Credenciais do Firebase ausentes. Configure FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL e FIREBASE_PRIVATE_KEY (ou FIREBASE_SERVICE_ACCOUNT_JSON).'
    );
  }

  return { projectId, clientEmail, privateKey };
}

let cachedDb: Firestore | null = null;

export function getDb(): Firestore {
  if (cachedDb) return cachedDb;

  const app = getApps().length
    ? getApp()
    : initializeApp({
        credential: cert(loadServiceAccount()),
      });

  cachedDb = getFirestore(app);
  return cachedDb;
}
