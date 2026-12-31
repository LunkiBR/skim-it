// Fosco: o fundo do skim-it depois de 2026-11-15. Sem ilustração, para não disputar com o texto em
// várias sessões abertas ao mesmo tempo (em tela dividida só a sessão em foco ganha vidro fosco).
// Só cor e luz, nunca desenho, e cada estado com um sinal que se lê de longe, nas bordas em volta do vidro:
// repouso quase cinza e sem brilho; trabalhando com o chão e os cantos na cor do projeto;
// esperando você com o chão cinza de novo e uma faixa de cores no alto, a aurora (coral, pêssego, rosa, magenta e violeta).
// Pedido de 2026-11-15: os três estados quase não se distinguiam (brilho 0,10 contra 0,20).
// 2026-11-28: o amarelo-ouro de "esperando você" ficou feio; a aurora venceu entre quatro direções.
// Cores da paleta indexada (hooks/palette.ts) e da aurora abaixo; modo claro pela media query do próprio SVG.
import { braille } from './braille'
import type { Arte } from './braille'
import { oklchFit } from './color'
import { scenePalette } from './palette'

// Estado da sessão que o fundo mostra.
export type SceneState = 'idle' | 'working' | 'waiting'

const W = 1600
const H = 1000

// Por estado: croma do chão (fração da paleta), força do brilho do projeto nos cantos e da aurora.
const LIGHTS: Record<SceneState, { ground: number; glow: { dark: number; light: number }; aurora: { dark: number; light: number } }> = {
  idle: { ground: 0.3, glow: { dark: 0.05, light: 0.04 }, aurora: { dark: 0, light: 0 } },
  working: { ground: 1, glow: { dark: 0.5, light: 0.6 }, aurora: { dark: 0, light: 0 } },
  waiting: { ground: 0.3, glow: { dark: 0, light: 0 }, aurora: { dark: 1, light: 1 } },
}

// A aurora de "esperando você", da esquerda para a direita: [luminosidade, croma, matiz] no escuro e no claro. A mesma
// em todo projeto (longe do matiz da maioria: o chão fica cinza e a cor do projeto só volta no trabalhando). No escuro a
// luz soma (screen); no claro multiplica, por isso a luminosidade cai.
const AURORA: { dark: [number, number, number]; light: [number, number, number] }[] = [
  { dark: [0.74, 0.19, 28], light: [0.6, 0.2, 28] },
  { dark: [0.84, 0.12, 62], light: [0.66, 0.14, 62] },
  { dark: [0.72, 0.2, 5], light: [0.58, 0.21, 5] },
  { dark: [0.68, 0.2, 340], light: [0.54, 0.21, 340] },
  { dark: [0.66, 0.18, 305], light: [0.52, 0.19, 305] },
]
const AURORA_AT = [0, 0.28, 0.52, 0.76, 1]

// O grão quebra as faixas do degradê no fosco puro. Com arte ele sai: muda no máximo 3 níveis em 255 por pixel e o
// filtro do tamanho da janela custa uns 30 MB (Edge sem janela, 2026-12-31).
const GRAIN = {
  filter: `<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`,
  rect: `<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".035" style="mix-blend-mode:overlay"/>`,
}

// arte: a arte em braille (hooks/braille.ts) por cima da luz. Com arte, a espera muda o fundo inteiro
// (pedido de 2026-11-30) e a faixa da aurora no alto sai.
export function ambientScene(o: { hue: number; state: SceneState; arte?: Arte | null }): string {
  const base = LIGHTS[o.state]
  const s = o.arte ? { ...base, aurora: { dark: 0, light: 0 } } : base
  const art = o.arte ? braille({ hue: o.hue, state: o.state, arte: o.arte }) : { style: '', body: '' }
  const { dark, light } = scenePalette({ hue: o.hue, chroma: s.ground })
  const ink = scenePalette({ hue: o.hue })
  const hex = (m: 'dark' | 'light') => AURORA.map(c => oklchFit(...c[m]))
  const stops = (m: 'dark' | 'light') => hex(m).map((c, i) => `.w${i}{stop-color:${c}}`).join('')
  // Sem animação (2026-11-30): a RAM é o gargalo de quem roda muitas sessões, e o respirar do trabalhando custava uns 15 MB
  // a mais no Edge sem janela (camada animada do tamanho da janela); o Desktop já parava o movimento do fundo.
  const style =
    `.a{stop-color:${dark.ground0}}.b{stop-color:${dark.ground1}}.p{stop-color:${ink.dark.inkStrong}}${stops('dark')}` +
    `.gl{opacity:${s.glow.dark}}.wm{mix-blend-mode:screen;opacity:${s.aurora.dark}}` +
    `@media (prefers-color-scheme: light){.wm{mix-blend-mode:multiply;opacity:${s.aurora.light}}.a{stop-color:${light.ground0}}.b{stop-color:${light.ground1}}.p{stop-color:${ink.light.tint}}.gl{mix-blend-mode:multiply}${stops('light')}.gl{opacity:${s.glow.light}}}` +
    art.style

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">` +
    `<style>${style}</style><defs>` +
    `<linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" class="a"/><stop offset="1" class="b"/></linearGradient>` +
    `<radialGradient id="tr" cx="1" cy="0" r="0.95"><stop offset="0" class="p"/><stop offset="1" class="p" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="bl" cx="0" cy="1" r="0.8"><stop offset="0" class="p"/><stop offset="1" class="p" stop-opacity="0"/></radialGradient>` +
    // Aurora: uma faixa de cores no alto da janela, onde a moldura em volta do vidro aparece, que some para baixo.
    // Faixa e máscara separadas: o degradê vai da esquerda para a direita e a máscara só apaga de cima para baixo.
    `<linearGradient id="ah" x1="0" y1="0" x2="1" y2="0">${AURORA_AT.map((o, i) => `<stop offset="${o}" class="w${i}"/>`).join('')}</linearGradient>` +
    `<linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".05" stop-color="#fff" stop-opacity=".62"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<mask id="am"><rect width="${W}" height="${H}" fill="url(#av)"/></mask>` +
    (o.arte ? '' : GRAIN.filter) +
    `</defs>` +
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>` +
    `<g class="gl"><rect width="${W}" height="${H}" fill="url(#tr)"/><rect width="${W}" height="${H}" fill="url(#bl)"/></g>` +
    `<g class="wm"><rect width="${W}" height="${H}" fill="url(#ah)" mask="url(#am)"/></g>` +
    art.body +
    (o.arte ? '' : GRAIN.rect) +
    `</svg>`
  )
}
