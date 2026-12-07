// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.futuroprevpi.com.br',
  output: 'server',
  adapter: vercel(),
  security: {
    // Permite POSTs no /admin quando acessado via túnel ou proxy reverso
    checkOrigin: false,
  },
  vite: {
    server: {
      // Aceita qualquer subdomínio do ngrok (o domínio gratuito muda a cada sessão).
      allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.io'],
    },
    preview: {
      allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.io'],
    },
  },
});
