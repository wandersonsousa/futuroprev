import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { UPLOADS_DIR } from '../../lib/informativos';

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

  const fullPath = path.join(UPLOADS_DIR, safe);
  if (!fs.existsSync(fullPath)) {
    return new Response('Not found', { status: 404 });
  }

  const ext = path.extname(safe).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const fileBuffer = fs.readFileSync(fullPath);

  return new Response(fileBuffer, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
