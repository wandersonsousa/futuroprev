import fs from 'node:fs';
import path from 'node:path';

export const INFORMATIVO_CATEGORIES = [
  'Reforma da Previdência',
  'Congresso & Brasília',
  'Investimentos',
  'Aposentadorias',
  'Diário Oficial',
  'Tribunais de Contas',
  'Ministério da Previdência',
  'Associações & RPPS',
] as const;

export type InformativoCategory = (typeof INFORMATIVO_CATEGORIES)[number];

export interface Informativo {
  slug: string;
  title: string;
  category: InformativoCategory;
  source: string;
  publishedAt: string; // YYYY-MM-DD
  readTime: string;
  summary: string;
  cover: string;
  coverAlt: string;
  externalUrl?: string;
  body: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'informativos.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

const DEFAULT_POSTS: Informativo[] = [
  {
    slug: 'isp-rpps-indicador-ministerio-previdencia',
    title: 'ISP-RPPS: como o indicador avalia a gestão do seu instituto',
    category: 'Ministério da Previdência',
    source: 'Ministério da Previdência Social',
    publishedAt: '2026-11-24',
    readTime: '3 min',
    summary: 'Critérios de gestão, transparência e equilíbrio avaliados no Índice de Situação Previdenciária.',
    cover: '/images/informativos/isp-rpps-ministerio.jpg',
    coverAlt: 'Análise de indicadores de gestão do ISP-RPPS',
    body: `O **Índice de Situação Previdenciária (ISP-RPPS)** é o indicador anual do Ministério da Previdência Social que avalia a gestão, a transparência e o equilíbrio financeiro e atuarial dos Regimes Próprios de Previdência Social (RPPS) dos entes federativos no Brasil.

## O que entra na avaliação
- **Gestão e Transparência:** regularidade nos envios de DAIR, DIPR, DPIN, DRAA e adesão ao Pró-Gestão.
- **Situação Financeira:** suficiência financeira e capacidade de honrar compromissos.
- **Situação Atuarial:** cobertura dos compromissos previdenciários e aderência do plano de custeio.

## Como evoluir o índice
- Auditar o extrato previdenciário antes do fechamento do exercício.
- Alinhar folha, contabilidade e CADPREV mensalmente.
- Manter atas e decisões dos conselhos e comitês documentadas.`,
  },
  {
    slug: 'reforma-previdencia-municipios-adequacao-local',
    title: 'Reforma da Previdência: pontos de atenção na legislação municipal',
    category: 'Reforma da Previdência',
    source: 'Equipe Técnica FuturoPrev',
    publishedAt: '2026-11-20',
    readTime: '3 min',
    summary: 'Dispositivos que exigem adequação local para manter o CRP regular e o equilíbrio atuarial.',
    cover: '/images/informativos/reforma-previdencia.jpg',
    coverAlt: 'Revisão normativa sobre Reforma da Previdência em RPPS',
    body: `A adequação das normas locais após as mudanças constitucionais segue entre os pontos mais sensíveis para prefeituras, câmaras e dirigentes de RPPS.

## Principais pontos avaliados
- **Rol de benefícios:** pagamento pelo RPPS restrito a aposentadorias e pensões por morte.
- **Alíquotas de contribuição:** observância dos pisos legais e da avaliação atuarial.
- **Regime de Previdência Complementar (RPC):** acompanhamento conforme obrigatoriedade local.
- **Regras de transição:** clareza normativa para evitar judicialização.

Antes de encaminhar projetos de lei à Câmara, vale cruzar o diagnóstico jurídico com o estudo atuarial atualizado.`,
  },
  {
    slug: 'agenda-brasilia-projetos-de-lei-rpps',
    title: 'Agenda em Brasília: projetos de lei e pautas de RPPS no Congresso',
    category: 'Congresso & Brasília',
    source: 'Congresso Nacional · Brasília',
    publishedAt: '2026-11-18',
    readTime: '3 min',
    summary: 'Como a tramitação sobre parcelamentos, CRP e COMPREV em Brasília impacta os municípios.',
    cover: '/images/informativos/congresso-brasilia.jpg',
    coverAlt: 'Acompanhamento de pautas previdenciárias no Congresso Nacional',
    body: `As decisões em tramitação no Congresso Nacional e no Conselho Nacional dos RPPS impactam diretamente o caixa das prefeituras e a gestão dos institutos municipais.

## Frentes em acompanhamento
- **Parcelamento de débitos:** regras e prazos para regularização junto ao Ministério da Previdência.
- **Regularidade e CRP:** critérios de emissão do Certificado de Regularidade Previdenciária.
- **COMPREV:** normas para agilizar a compensação previdenciária entre RGPS e RPPS.`,
  },
  {
    slug: 'investimentos-rpps-dpin-dair-boas-praticas',
    title: 'Investimentos em RPPS: boas práticas na DPIN e no envio do DAIR',
    category: 'Investimentos',
    source: 'Comitê de Investimentos · CMN',
    publishedAt: '2026-11-14',
    readTime: '3 min',
    summary: 'Alinhamento entre Política Anual de Investimentos, meta atuarial e entregas mensais.',
    cover: '/images/informativos/investimentos-rpps.jpg',
    coverAlt: 'Gestão da carteira de investimentos do RPPS',
    body: `A gestão dos recursos garantidores exige aderência às resoluções do CMN e atuação documentada do Comitê de Investimentos e dos Conselhos.

## Checklist de governança
- **DPIN consistente:** limites compatíveis com liquidez, fluxo de caixa e meta atuarial.
- **Credenciamento atualizado:** dossiês e pareceres formais antes de qualquer realocação.
- **DAIR mensal em dia:** conferência contínua de posições e enquadramento no CADPREV.`,
  },
  {
    slug: 'aposentadorias-organizacao-processos-tces',
    title: 'Aposentadorias: como instruir processos e evitar diligências nos TCEs',
    category: 'Aposentadorias',
    source: 'Tribunais de Contas · RPPS',
    publishedAt: '2026-11-10',
    readTime: '3 min',
    summary: 'Conferência de CTC, base contributiva e enquadramento legal para agilizar registros nos TCEs.',
    cover: '/images/informativos/aposentadorias-regras.jpg',
    coverAlt: 'Organização documental de processos de aposentadoria',
    body: `Processos de aposentadoria e pensão bem instruídos reduzem o prazo de concessão e evitam diligências nos Tribunais de Contas de todo o Brasil.

## Pontos críticos
- **Validação da CTC:** conferir períodos averbados já preparando a futura compensação via COMPREV.
- **Base contributiva:** checar verbas incorporáveis e histórico remuneratório.
- **Fundamentação legal:** enquadrar com precisão a regra permanente ou de transição.`,
  },
  {
    slug: 'tribunais-de-contas-diario-oficial-rotina-preventiva',
    title: 'Tribunais de Contas e Diário Oficial: rotina preventiva de conformidade',
    category: 'Tribunais de Contas',
    source: 'TCEs do Brasil · Diário Oficial',
    publishedAt: '2026-11-06',
    readTime: '3 min',
    summary: 'Acompanhamento de portarias do Diário Oficial, associações de RPPS e prazos dos TCEs.',
    cover: '/images/informativos/tribunais-de-contas.jpg',
    coverAlt: 'Acompanhamento de obrigações junto aos Tribunais de Contas e Diário Oficial',
    body: `A conformidade contínua depende do acompanhamento integrado do **Diário Oficial**, das orientações de **associações de previdência** e dos sistemas dos **Tribunais de Contas de todo o Brasil**.

## Boas práticas
- **Calendário único:** concentrar prazos de DAIR, DIPR, DPIN, DRAA e TCEs.
- **Monitoramento diário:** acompanhar portarias ministeriais e atos de nomeação de conselheiros.
- **Evidências de controle interno:** manter pareceres e resoluções organizados para auditorias.`,
  },
];

function ensureStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_POSTS, null, 2), 'utf8');
  }
}

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `materia-${Date.now()}`;
}

export function getAllInformativos(): Informativo[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const items = JSON.parse(raw) as Informativo[];
    return [...items].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  } catch {
    return [...DEFAULT_POSTS];
  }
}

export function getInformativoBySlug(slug: string): Informativo | undefined {
  return getAllInformativos().find((p) => p.slug === slug);
}

export function saveInformativo(input: Omit<Informativo, 'slug'> & { slug?: string; originalSlug?: string }): Informativo {
  ensureStore();
  const posts = getAllInformativos();
  const targetSlug = (input.slug?.trim() ? slugify(input.slug) : slugify(input.title));
  const original = input.originalSlug?.trim();

  const readMinutes = Math.max(1, Math.ceil((input.body || '').split(/\s+/).filter(Boolean).length / 180));
  const post: Informativo = {
    slug: targetSlug,
    title: input.title.trim(),
    category: INFORMATIVO_CATEGORIES.includes(input.category)
      ? input.category
      : 'Ministério da Previdência',
    source: input.source.trim() || 'Equipe Técnica FuturoPrev',
    publishedAt: input.publishedAt.trim() || new Date().toISOString().slice(0, 10),
    readTime: input.readTime?.trim() || `${readMinutes} min`,
    summary: input.summary.trim(),
    cover: input.cover.trim() || '/images/informativos/reforma-previdencia.jpg',
    coverAlt: input.coverAlt?.trim() || input.title.trim(),
    externalUrl: input.externalUrl?.trim() || '',
    body: input.body.trim(),
  };

  const idx = original
    ? posts.findIndex((p) => p.slug === original)
    : posts.findIndex((p) => p.slug === targetSlug);

  if (idx >= 0) {
    posts[idx] = post;
  } else {
    // Evita colisão de slug em nova matéria
    let uniqueSlug = post.slug;
    let suffix = 2;
    while (posts.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${post.slug}-${suffix++}`;
    }
    post.slug = uniqueSlug;
    posts.unshift(post);
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2), 'utf8');
  return post;
}

export function deleteInformativo(slug: string): boolean {
  ensureStore();
  const posts = getAllInformativos();
  const next = posts.filter((p) => p.slug !== slug);
  if (next.length === posts.length) return false;
  fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), 'utf8');
  return true;
}

export function formatDateShort(iso: string): string {
  const [y, m, d] = (iso || '').split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function formatDateLong(iso: string): string {
  const [y, m, d] = (iso || '').split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatInline(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*(.+?)\*/g, '<em>$1</em>');
  return out;
}

export function renderSimpleMarkdown(md: string): string {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h3>${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      closeList();
      html.push(`<h2>${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${formatInline(line.slice(2))}</li>`);
    } else {
      closeList();
      html.push(`<p>${formatInline(line)}</p>`);
    }
  }
  closeList();
  return html.join('\n');
}
