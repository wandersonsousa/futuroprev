import crypto from 'node:crypto';
import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../lib/auth';
import { saveUpload } from '../../../lib/uploads';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

// Limite de 4 MB para ficar abaixo do limite de 4.5 MB do payload serverless na Vercel
const MAX_BYTES = 4 * 1024 * 1024;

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
        JSON.stringify({ ok: false, error: 'Formato inválido. Use JPG, PNG, WebP ou GIF.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (file.size > MAX_BYTES) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Imagem muito grande (máx. 4 MB).' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const filename = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await saveUpload(filename, buffer, file.type);

    return new Response(JSON.stringify({ ok: true, url: `/uploads/${filename}` }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[upload] Falha ao salvar imagem no Firestore:', err);
    return new Response(JSON.stringify({ ok: false, error: 'Falha no upload da imagem.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
