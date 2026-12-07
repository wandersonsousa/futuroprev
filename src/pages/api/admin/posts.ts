import type { APIRoute } from 'astro';
import { isAuthenticated } from '../../../lib/auth';
import {
  deleteInformativo,
  getAllInformativos,
  saveInformativo,
  type InformativoCategory,
} from '../../../lib/informativos';

function unauthorized() {
  return new Response(JSON.stringify({ ok: false, error: 'Sessão expirada. Faça login novamente.' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ cookies }) => {
  if (!isAuthenticated(cookies)) return unauthorized();
  const posts = await getAllInformativos();
  return new Response(JSON.stringify({ ok: true, posts }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAuthenticated(cookies)) return unauthorized();
  try {
    const data = (await request.json()) as Record<string, unknown>;
    const title = String(data.title || '').trim();
    const summary = String(data.summary || '').trim();
    const body = String(data.body || '').trim();

    if (!title || !summary || !body) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Preencha título, resumo e texto da matéria.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const post = await saveInformativo({
      originalSlug: String(data.originalSlug || ''),
      slug: String(data.slug || ''),
      title,
      category: String(data.category || 'Ministério da Previdência') as InformativoCategory,
      source: String(data.source || 'Equipe Técnica FuturoPrev'),
      publishedAt: String(data.publishedAt || new Date().toISOString().slice(0, 10)),
      readTime: String(data.readTime || ''),
      summary,
      cover: String(data.cover || '/images/informativos/reforma-previdencia.jpg'),
      coverAlt: String(data.coverAlt || title),
      externalUrl: String(data.externalUrl || ''),
      body,
    });

    return new Response(JSON.stringify({ ok: true, post }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[posts] Erro ao salvar publicação:', err);
    return new Response(JSON.stringify({ ok: false, error: 'Erro ao salvar publicação.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  if (!isAuthenticated(cookies)) return unauthorized();
  try {
    const url = new URL(request.url);
    const slug = url.searchParams.get('slug') || '';
    if (!slug) {
      return new Response(JSON.stringify({ ok: false, error: 'Slug ausente.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const removed = await deleteInformativo(slug);
    return new Response(JSON.stringify({ ok: removed }), {
      status: removed ? 200 : 404,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[posts] Erro ao excluir publicação:', err);
    return new Response(JSON.stringify({ ok: false, error: 'Erro ao excluir publicação.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
