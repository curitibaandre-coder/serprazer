// Meta Pixel da SER. O codigo base fica em app/layout.tsx (dispara PageView
// em toda pagina). Aqui ficam os eventos do funil.
//
// Nunca mandar parametro com resposta do quiz, fator ou qualquer dado de saude:
// o Meta restringe dado sensivel de saude e pode limitar a conta.

export const META_PIXEL_ID = "1147392877666005";

type Fbq = (...args: unknown[]) => void;

function fbq(): Fbq | null {
  if (typeof window === "undefined") return null;
  const f = (window as unknown as { fbq?: Fbq }).fbq;
  return typeof f === "function" ? f : null;
}

/** Evento padrao do Meta (Lead, ViewContent, InitiateCheckout...). */
export function rastrear(evento: string) {
  try {
    fbq()?.("track", evento);
  } catch {}
}

/** Evento personalizado (ex.: QuizIniciado). */
export function rastrearCustom(evento: string) {
  try {
    fbq()?.("trackCustom", evento);
  } catch {}
}
