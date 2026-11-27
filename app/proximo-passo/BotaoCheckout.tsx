"use client";

import { useEffect, useState } from "react";
import { rastrear } from "@/lib/pixel";

const CHAVE = "ser-vsl-botao-liberado";

type PlayerVturb = HTMLElement & { currentTime?: number };

/**
 * Botao do checkout da Eduzz.
 *
 * - Repassa a query string da pagina (utm_*, fbclid etc.) para o checkout,
 *   pra venda ficar atribuida ao anuncio.
 * - `segundos` > 0 esconde o botao ate esse ponto do VIDEO (tempo do pitch),
 *   lido do player do VTurb. Quem pausa nao ve o botao antes da hora.
 *   Uma vez liberado, fica liberado nas proximas visitas.
 * - Se o player nao carregar, o botao aparece depois de `segundos` de pagina
 *   aberta, pra ninguem ficar sem como comprar.
 */
export default function BotaoCheckout({
  href,
  segundos = 0,
  playerSelector = "vturb-smartplayer",
}: {
  href: string;
  segundos?: number;
  playerSelector?: string;
}) {
  const [link, setLink] = useState(href);
  const [visivel, setVisivel] = useState(segundos <= 0);

  useEffect(() => {
    const atual = new URLSearchParams(window.location.search);
    if ([...atual.keys()].length) {
      const url = new URL(href);
      atual.forEach((v, k) => {
        if (!url.searchParams.has(k)) url.searchParams.set(k, v);
      });
      setLink(url.toString());
    }
  }, [href]);

  useEffect(() => {
    if (segundos <= 0) return;

    try {
      if (localStorage.getItem(CHAVE) === "1") {
        setVisivel(true);
        return;
      }
    } catch {}

    const liberar = () => {
      setVisivel(true);
      try {
        localStorage.setItem(CHAVE, "1");
      } catch {}
    };

    const inicio = Date.now();
    let playerFuncionou = false;

    const t = window.setInterval(() => {
      const player = document.querySelector<PlayerVturb>(playerSelector);
      const tempo = player?.currentTime;
      if (typeof tempo === "number" && Number.isFinite(tempo)) {
        if (tempo > 0) playerFuncionou = true;
        if (tempo >= segundos) {
          liberar();
          window.clearInterval(t);
        }
        return;
      }
      // player nao respondeu: cai para o tempo de pagina
      if (!playerFuncionou && Date.now() - inicio >= segundos * 1000) {
        liberar();
        window.clearInterval(t);
      }
    }, 500);

    return () => window.clearInterval(t);
  }, [segundos, playerSelector]);

  if (!visivel) return null;

  return (
    <a className="btn btn-verde btn-checkout entra" href={link} onClick={() => rastrear("InitiateCheckout")}>
      Comprar agora
    </a>
  );
}
