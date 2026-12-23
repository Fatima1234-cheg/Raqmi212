import type { Firestore } from "firebase/firestore";

/**
 * Firebase is used as the contact-form database (Firestore).
 * Values come from environment variables so no secret is committed.
 * Set them in `.env` (see `.env.example`).
 */
const options = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/** True once the three required Firebase keys are present. */
export const isFirebaseConfigured = Boolean(
  options.apiKey && options.projectId && options.appId
);

/** Firestore collection where contact messages are stored. */
export const CONTACT_COLLECTION = "contactMessages";

/**
 * Lazily initialises Firebase and returns a Firestore instance.
 * The SDK is imported on demand so it never bloats the initial bundle —
 * it only loads the moment a visitor actually submits the contact form.
 */
export async function getDb(): Promise<Firestore | null> {
  if (!isFirebaseConfigured) return null;
  const [{ initializeApp }, { getFirestore }] = await Promise.all([
    import("firebase/app"),
    import("firebase/firestore"),
  ]);
  return getFirestore(initializeApp(options));
}
