// @ts-check

import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
// Función auxiliar para slugify (inlined para evitar dependencias de TS en configuración)
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';
import { AstroPWAIntegration } from '@vite-pwa/astro';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');

async function getBloggerPostUrls(siteUrl) {
  const API_KEY = env.BLOGGER_API_KEY?.trim();
  const BLOG_ID = env.BLOGGER_BLOG_ID?.trim();
  if (!API_KEY || !BLOG_ID) return [];

  try {
    const bloggerApiUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts?key=${encodeURIComponent(API_KEY)}&fetchBodies=false&maxResults=500`;
    const response = await fetch(bloggerApiUrl, {
      headers: { Accept: 'application/json', Referer: `${siteUrl}/` },
    });
    if (!response.ok) throw new Error('Failed to fetch posts from Blogger API');
    const data = await response.json();
    const posts = data.items || [];

    return posts.map(post => {
      return new URL(`blog/${slugify(post.title)}`, siteUrl).href;
    });
  } catch (error) {
    console.warn('Could not generate sitemap for blog posts:', error.message);
    return [];
  }
}

// Usamos SITE desde entorno (con fallback a producción) para asegurar canonical/sitemap correctos.
const site = env.SITE?.trim() || 'https://webgae.com';
const bloggerUrls = await getBloggerPostUrls(site);

const isDevCommand = process.argv.slice(2).includes('dev');

// https://astro.build/config
export default defineConfig({
  // Usamos una variable de entorno para el dominio.
  // En desarrollo, usará localhost. En producción, usará la URL que definas.
  site: site,
  output: 'server',
  build: {
    // @astrojs/cloudflare@15 escribe los assets del cliente en esta ruta;
    // @vite-pwa/astro@2 usa build.client para localizar el directorio de salida.
    client: '../.cloudflare/output/v1/workers/default/assets/',
  },
  adapter: isDevCommand
    ? node({ mode: 'standalone' })
    : cloudflare({
        prerenderEnvironment: 'node',
        imageService: 'compile',
        remoteBindings: false,
        // Pass-through a @cloudflare/vite-plugin: evita ejecutar workerd para generar tipos runtime en entornos sin soporte.
        // @ts-expect-error Option forwarded via ...cloudflareOptions to @cloudflare/vite-plugin
        types: { includeRuntime: false },
      }),
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    mdx(),
    sitemap({
      customPages: bloggerUrls,
    }),
    preact(),
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallback: null,
      },
      manifest: {
        name: 'Webgae - Desarrollo Web Moderno',
        short_name: 'Webgae',
        description: 'Desarrollo web moderno y eficaz con las últimas tecnologías',
        theme_color: '#2337ff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
          {
            src: '/favicon.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
          {
            src: '/favicon.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
          },
        ],
      },
    })
  ]
});
