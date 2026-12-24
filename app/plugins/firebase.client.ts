import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

export interface FirebaseServices {
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
  googleProvider: GoogleAuthProvider | null;
  isConfigured: boolean;
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const apiKey = String(config.public.firebaseApiKey ?? '');
  const projectId = String(config.public.firebaseProjectId ?? '');
  const authDomain = String(config.public.firebaseAuthDomain ?? '');
  const storageBucket = String(config.public.firebaseStorageBucket ?? '');
  const messagingSenderId = String(config.public.firebaseMessagingSenderId ?? '');
  const appId = String(config.public.firebaseAppId ?? '');
  const measurementId = String(config.public.firebaseMeasurementId ?? '');

  const isConfigured = Boolean(
    apiKey &&
      projectId &&
      !apiKey.includes('your_') &&
      !projectId.includes('your_'),
  );

  let firebaseApp: FirebaseApp | null = null;
  let auth: Auth | null = null;
  let db: Firestore | null = null;
  let googleProvider: GoogleAuthProvider | null = null;

  if (isConfigured) {
    try {
      const existing = getApps();
      firebaseApp =
        existing.length > 0
          ? existing[0]!
          : initializeApp({
              apiKey,
              authDomain,
              projectId,
              storageBucket,
              messagingSenderId,
              appId,
              ...(measurementId ? { measurementId } : {}),
            });
      auth = getAuth(firebaseApp);
      db = getFirestore(firebaseApp);
      googleProvider = new GoogleAuthProvider();
    } catch (error) {
      console.warn('[firebase] Initialization skipped:', error);
    }
  }

  const services: FirebaseServices = {
    app: firebaseApp,
    auth,
    db,
    googleProvider,
    isConfigured: Boolean(firebaseApp && auth && db),
  };

  return {
    provide: {
      firebase: services,
    },
  };
});
