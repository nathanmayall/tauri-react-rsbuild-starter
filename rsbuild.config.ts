import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSvgr } from '@rsbuild/plugin-svgr';

// @ts-expect-error process is a nodejs global
const host: string = import.meta.env.TAURI_DEV_HOST;

export default defineConfig({
  plugins: [pluginReact(), pluginSvgr()],

  // rsbuild options tailored for Tauri development and only applied in `tauri dev` or `tauri build`

  // 1. tauri expects a fixed port, fail if that port is not available
  dev: {
    hmr: !!host,
    client: host
      ? {
          protocol: 'ws',
          host,
          port: 1421,
        }
      : undefined,
    watchFiles: {
      // 2. tell rsbuild to watch anything in the src folder
      paths: ['**/src/**'],
    },
  },
  server: {
    port: 1420,
    strictPort: true,
    host: host || 'localhost',
  },
});
