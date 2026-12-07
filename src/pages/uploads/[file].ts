import path from 'node:path';
import type { APIRoute } from 'astro';
import { getUpload } from '../../lib/uploads';

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

export const GET: APIRoute = async ({ params }) => {
  const raw = params.file || '';
  const safe = path.basename(raw);
  if (!safe || safe !== raw || safe.includes('..')) {
    return new Response('Not found', { status: 404 });
  }

  try {
    const stored = await getUpload(safe);
    if (!stored || stored.buffer.length === 0) {
      return new Response('Not found', { status: 404 });
    }

    const ext = path.extname(safe).toLowerCase();
    const contentType = stored.contentType || MIME[ext] || 'application/octet-stream';

    return new Response(new Uint8Array(stored.buffer), {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'CDN-Cache-Control': 'public, max-age=31536000, immutable',
        'Vercel-CDN-Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error('[uploads] Falha ao ler imagem do Firestore:', err);
    return new Response('Internal server error', { status: 500 });
  }
};
