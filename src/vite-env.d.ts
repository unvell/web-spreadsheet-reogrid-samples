/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** ReoGrid Pro license key — set in `.env.local` (git-ignored). */
  readonly VITE_REOGRID_LICENSE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
