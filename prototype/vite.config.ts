import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const allowIndexing = env.VITE_ALLOW_INDEXING === 'true';
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'env-seo-meta',
        transformIndexHtml(html) {
          let out = html;
          if (allowIndexing) {
            out = out.replace(
              '<meta name="robots" content="noindex, nofollow" />',
              '<meta name="robots" content="index, follow" />'
            );
          }
          if (siteUrl) {
            out = out.replace(
              '</head>',
              `  <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`
            );
          }
          return out;
        },
      },
    ],
  };
});
