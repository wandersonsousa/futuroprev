import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../lib/auth';
import { UPLOADS_DIR } from '../../../lib/informativos';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAuthenticated(cookies)) {
    return new Response(JSON.stringify({ ok: false, error: 'Não autorizado.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ ok: false, error: 'Nenhuma imagem enviada.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Formato inválido. Use JPG, PNG ou WebP.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (file.size > MAX_BYTES) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Imagem muito grande (máx. 5 MB).' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const filename = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);

    return new Response(JSON.stringify({ ok: true, url: `/uploads/${filename}` }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Falha no upload da imagem.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
