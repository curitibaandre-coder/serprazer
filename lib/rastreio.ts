// Parametros de rastreio do anuncio (utm_*, src, sck, fbclid...) ate o checkout.
//
// O anuncio cai no quiz com ?utm_source=...; depois a pessoa vai para
// /proximo-passo e de la para a Eduzz. Sem isto as UTMs se perdem no meio do
// caminho. Guardamos o que chegou e anexamos em cada link do funil.
//
// A Eduzz registra utm_source, utm_medium, utm_campaign e utm_content na venda.
// Os demais (src, sck, utm_term, fbclid...) vao junto, pra ferramentas de
// rastreio que leem a URL do checkout.

const CHAVE = "ser-rastreio";
const VALIDADE_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias

// nunca repassar dado pessoal nem parametro de preenchimento do checkout
const BLOQUEADOS = new Set(["nome", "email", "cel", "doc", "telefone", "whatsapp", "cupom", "a"]);

type Salvo = { params: Record<string, string>; em: number };

function lerDaUrl(): Record<string, string> {
  const out: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((v, k) => {
    if (v && !BLOQUEADOS.has(k.toLowerCase())) out[k] = v;
  });
  return out;
}

/** Chamar ao abrir qualquer pagina do funil. Se vieram parametros novos, eles substituem os antigos. */
export function capturarParametros() {
  if (typeof window === "undefined") return;
  const atuais = lerDaUrl();
  if (!Object.keys(atuais).length) return;
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ params: atuais, em: Date.now() } satisfies Salvo));
  } catch {}
}

export function parametrosGuardados(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const daUrl = lerDaUrl();
  if (Object.keys(daUrl).length) return daUrl;
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Salvo | null;
    if (salvo && Date.now() - salvo.em < VALIDADE_MS) return salvo.params;
  } catch {}
  return {};
}

/** Devolve `base` com os parametros de rastreio anexados (sem sobrescrever os que ja existem). */
export function comParametros(base: string): string {
  const params = parametrosGuardados();
  if (!Object.keys(params).length) return base;
  const url = new URL(base, window.location.origin);
  for (const [k, v] of Object.entries(params)) {
    if (!url.searchParams.has(k)) url.searchParams.set(k, v);
  }
  return url.origin === window.location.origin ? url.pathname + url.search + url.hash : url.toString();
}
