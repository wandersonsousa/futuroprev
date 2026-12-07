import type { APIRoute } from 'astro';
import { createSessionCookie, verifyCredentials } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = String(body.email || '');
    const password = String(body.password || '');

    if (!password || !verifyCredentials(email, password)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Senha incorreta.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    createSessionCookie(cookies, email);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Requisição inválida.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
