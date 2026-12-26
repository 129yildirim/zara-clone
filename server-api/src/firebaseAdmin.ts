import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { applicationDefault, cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let firestore: Firestore | null = null;

function initializeFirestore(): Firestore | null {
  if (getApps().length > 0) return getFirestore();

  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const googleCredentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (serviceAccountPath) {
    const rawAccount: unknown = JSON.parse(
      readFileSync(resolve(process.cwd(), serviceAccountPath), 'utf8'),
    );
    if (!rawAccount || typeof rawAccount !== 'object') {
      throw new Error('Firebase service account dosyası geçersiz.');
    }
    return getFirestore(
      initializeApp({ credential: cert(rawAccount as ServiceAccount) }),
    );
  }

  if (googleCredentialsPath) {
    return getFirestore(initializeApp({ credential: applicationDefault() }));
  }

  return null;
}

try {
  firestore = initializeFirestore();
} catch (error) {
  const message = error instanceof Error ? error.message : 'Bilinmeyen Firebase Admin hatası.';
  console.error(`[server-api] Firebase Admin başlatılamadı: ${message}`);
}

export const firebaseCatalogDb = firestore;
