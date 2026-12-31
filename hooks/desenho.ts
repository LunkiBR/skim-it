// Peças em SVG do cartão de ajustes: o Desktop só desenha o `label` de um botão e uma Box não tem raio exato, então o
// que precisa disso é SVG. Puro, sem `$`; as cores vêm de classes do hooks/v4.ts (duas paletas no próprio SVG).
// Testado em scripts/check-v4.mjs.
import { fitText, textWidth } from './measure'
import { svg, txt } from './v4'

export type Piece = { source: string; width: number; height: number }

/** O bloco do projeto: altura 28, raio 6, fundo project/9, nome 13/600 na tinta. */
export function blockPiece(name: string, hue: number, max = 220): Piece {
  const text = fitText(name, 13, 600, max)
  const width = 20 + textWidth(text, 13, 600)
  const body = `<rect x="0" y="0" width="${width}" height="28" rx="6" class="f-p9"/>` + txt(10, 14, text, 13, 600, 'f-pink')
  return { source: svg(width, 28, body, hue), width, height: 28 }
}

/** Linha fina de 1 px na cor de borda (divisória do cartão de ajustes). */
export function rulePiece(width: number, hue: number): Piece {
  const w = Math.max(1, Math.round(width))
  return { source: svg(w, 1, `<rect width="${w}" height="1" class="f-b6"/>`, hue), width: w, height: 1 }
}
