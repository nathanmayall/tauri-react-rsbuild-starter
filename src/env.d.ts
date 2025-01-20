/// <reference types="@rsbuild/core/types" />

interface ImportMetaEnv {
  // import.meta.env.PUBLIC_FOO
  readonly TAURI_DEV_HOST: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
