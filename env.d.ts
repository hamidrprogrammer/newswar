/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
 readonly VITE_SENTRY_DSN: string;

  // add more env vars here if needed...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
