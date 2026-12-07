// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.futuroprevpi.com.br',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  security: {
    // Permite POSTs no /admin quando acessado via túnel ngrok ou proxy reverso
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
