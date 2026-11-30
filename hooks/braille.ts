// Arte em braille para o fundo: pontos em braille (2×4 por caractere), 400 colunas, como o estilo "Braille" do gerador
// do devault no máximo de detalhe, em várias cores (com várias sessões lado a lado o detalhe some e o que se lê é a cor).
// 2026-11-30: ele escolhe no cartão entre nebulosa e correntes (ou nenhuma); a cor segue o projeto. O repouso nem tão
// escuro nem tão claro; o claro sobre papel tingido (fundo branco não agradou); "esperando você" muda o fundo inteiro: a
// mesma arte nas cores da aurora sobre um chão ameixa.
// RAM é o gargalo da máquina dele, e CPU no motor dos hooks é cara: o desenho vem pronto de hooks/arte-dados.ts (gerado
// por scripts/gen-arte.mjs), igual em todo projeto e em todo estado; aqui só entram as cores e a luz. A arte é parada
// (sem animação, que pediria uma camada a mais na janela; o Desktop já para o movimento do fundo).
import type { SceneState } from './ambient'
import { ARTE_DADOS } from './arte-dados'
import { oklchFit } from './color'

export type Arte = 'nebulosa' | 'correntes'
export const ARTES: readonly Arte[] = ['nebulosa', 'correntes']

/** O ajuste guardado (`fundoArte`): nebulosa por padrão, correntes, ou 'nenhuma' (null: só o fundo fosco). */
export const parseArte = (v: unknown): Arte | null => (v === 'correntes' ? 'correntes' : v === 'nenhuma' ? null : 'nebulosa')

const W = 1600
const H = 1000
// Tamanho da letra do braille a 2 unidades por ponto: os 15 px da Maré (4 por ponto) pela metade.
const FONT_SIZE = 7.5
// shortcut: avanço e altura do braille são os do Segoe UI Symbol (0,753 em), como na Maré; em outra fonte a grade
// fica um pouco desigual. Trocar se o app for além do Windows.
const FONT = `"Segoe UI Symbol","Apple Braille","Cascadia Mono",monospace`
const r1 = (n: number) => Math.round(n * 10) / 10

type Paleta = 'projeto' | 'aurora'
// Por estado: quanto de cor a arte guarda, a paleta e a opacidade.
// `under`: no escuro, uma luz por baixo da arte que tinge o chão inteiro (o repouso não fica tão escuro; a espera muda o
// fundo todo): [luminosidade, croma, matiz ou null para o do projeto, opacidade].
type Under = [number, number, number | null, number] | null
const STATE: Record<SceneState, { chroma: number; paleta: Paleta; opacity: { dark: number; light: number }; under: Under }> = {
  idle: { chroma: 0.55, paleta: 'projeto', opacity: { dark: 0.7, light: 0.6 }, under: [0.38, 0.05, null, 0.55] },
  working: { chroma: 1, paleta: 'projeto', opacity: { dark: 0.95, light: 0.85 }, under: null },
  waiting: { chroma: 1, paleta: 'aurora', opacity: { dark: 1, light: 0.85 }, under: [0.34, 0.11, 330, 0.75] },
}

/** Cinco degraus por modo, do fundo ao brilho. Projeto: quatro tons vizinhos do matiz; aurora: violeta a pêssego. */
function palette(paleta: Paleta, hue: number, chroma: number, mode: 'dark' | 'light'): string[] {
  const steps: [number, number, number][] =
    paleta === 'projeto'
      ? mode === 'dark'
        ? [[0.5, 0.13, hue - 40], [0.6, 0.15, hue - 14], [0.7, 0.15, hue + 12], [0.8, 0.12, hue + 38], [0.95, 0.04, hue + 20]]
        : [[0.62, 0.13, hue - 40], [0.55, 0.16, hue - 14], [0.48, 0.17, hue + 12], [0.42, 0.16, hue + 38], [0.32, 0.1, hue + 20]]
      : mode === 'dark'
        ? [[0.62, 0.2, 305], [0.68, 0.22, 340], [0.74, 0.2, 5], [0.8, 0.16, 32], [0.95, 0.06, 60]]
        : [[0.6, 0.15, 305], [0.55, 0.19, 340], [0.5, 0.2, 5], [0.48, 0.17, 32], [0.4, 0.12, 45]]
  return steps.map(([L, C, H]) => oklchFit(L, C * chroma, H))
}

/** No claro, um papel tingido por baixo da arte (fundo branco não agradou): o matiz do projeto, ou rosado na espera. */
const paper = (paleta: Paleta, hue: number) => (paleta === 'projeto' ? oklchFit(0.9, 0.035, hue) : oklchFit(0.9, 0.04, 10))

export type Braille = { style: string; body: string }

/** CSS e <g> de uma arte em braille para um estado e um matiz de projeto. */
export function braille(o: { hue: number; state: SceneState; arte: Arte }): Braille {
  const st = STATE[o.state]
  const dark = palette(st.paleta, o.hue, st.chroma, 'dark')
  const light = palette(st.paleta, o.hue, st.chroma, 'light')
  const style =
    `.bf{font:${FONT_SIZE}px ${FONT};opacity:${st.opacity.dark};pointer-events:none}` +
    dark.map((c, i) => `.bf${i}{fill:${c}}`).join('') +
    `.bfg{display:none}` +
    `@media (prefers-color-scheme: light){.bfu{display:none}.bf{opacity:${st.opacity.light}}${light.map((c, i) => `.bf${i}{fill:${c}}`).join('')}` +
    `.bfg{display:inline;fill:${paper(st.paleta, o.hue)}}}`
  const body = ARTE_DADOS[o.arte].map((t, i) => (t ? `<g class="bf${i}">${t}</g>` : '')).join('')
  // Luz de baixo (só no escuro): mais forte no rodapé, onde a arte se junta, e ainda presente no alto.
  const u = st.under
  const under = u
    ? `<linearGradient id="bfu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${oklchFit(u[0], u[1], u[2] ?? o.hue)}" stop-opacity="${r1(u[3] * 50) / 100}"/><stop offset="1" stop-color="${oklchFit(u[0], u[1], u[2] ?? o.hue)}" stop-opacity="${u[3]}"/></linearGradient>` +
      `<rect class="bfu" width="${W}" height="${H}" fill="url(#bfu)"/>`
    : ''
  return { style, body: under + `<rect class="bfg" width="${W}" height="${H}"/>` + (body ? `<g class="bf">${body}</g>` : '') }
}
