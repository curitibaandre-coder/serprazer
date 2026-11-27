"use client";

import { useEffect } from "react";
import { rastrear } from "@/lib/pixel";

// guarda por carregamento de pagina: em dev o React roda o efeito duas vezes
const jaDisparados = new Set<string>();

/** Dispara um evento do Pixel uma vez quando a pagina abre. */
export default function EventoPixel({ evento }: { evento: string }) {
  useEffect(() => {
    if (jaDisparados.has(evento)) return;
    jaDisparados.add(evento);
    rastrear(evento);
  }, [evento]);
  return null;
}
