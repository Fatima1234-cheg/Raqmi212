/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Contact form — Firebase / Firestore (primary database)
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;

  // Contact form — optional fallback providers
  readonly VITE_FORMSPREE_FORM_ID?: string;
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;

  // Public site URL used for canonical / Open Graph tags
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
