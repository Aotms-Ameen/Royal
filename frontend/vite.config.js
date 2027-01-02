import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'node:path';
import { vitePluginSeo } from './seo/vite-plugin-seo.mjs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '');
  const apiTarget = env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:4000';

  const proxyConfig = {
    '/api': {
      target: apiTarget,
      changeOrigin: true,
      secure: false,
    },
  };

  return {
    define: { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
    plugins: [vitePluginSeo({ siteUrl: env.SITE_URL || env.VITE_SITE_URL })],
    server: {
      port: 5173,
      proxy: proxyConfig,
    },
    preview: {
      port: 4173,
      proxy: proxyConfig,
    },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 500,
      rolldownOptions: {
        input: {
          main: resolve(import.meta.dirname, 'index.html'),
          previewPanels: resolve(import.meta.dirname, 'preview-panels.html'),
        },
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-three-core',
                test: /node_modules[\\/]three[\\/]build[\\/]three\.core\.js$/,
                priority: 35,
              },
              {
                name: 'vendor-three-renderer',
                test: /node_modules[\\/]three[\\/]build[\\/]three\.module\.js$/,
                priority: 35,
              },
              {
                name: 'vendor-three-addons',
                test: /node_modules[\\/]three[\\/]examples[\\/]jsm[\\/]/,
                priority: 25,
              },
              {
                name: 'vendor-three',
                test: /node_modules[\\/]three[\\/]/,
                priority: 10,
              },
              {
                name: 'showroom-3d',
                test: /src[\\/]three[\\/]showroom3d\.js$/,
                priority: 20,
              },
              {
                name: 'hero-shader',
                test: /src[\\/]three[\\/]HeroGoldShaderScene\.js$/,
                priority: 20,
              },
              {
                name: 'infinite-menu',
                test: /src[\\/]three[\\/]infiniteMenu\.js$/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
  };
});
