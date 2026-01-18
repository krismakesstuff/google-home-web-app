/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_CLIENT_ID: string;
  readonly VITE_GOOGLE_DEVICE_ACCESS_PROJECT_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
