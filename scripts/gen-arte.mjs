// Gera hooks/arte-dados.ts: o desenho das artes em braille (nebulosa e correntes), feito aqui e não no mod.
// Por quê: no motor dos hooks o cálculo levava segundos por estado (os testes da cena passaram de 5 s), e o desenho não
// muda com o projeto (só a cor, que o hooks/braille.ts põe por cima). Guardado pronto, o mod não gasta CPU nem memória
// temporária para fazê-lo.
// Uso: node scripts/gen-arte.mjs   (rode de novo depois de mudar qualquer coisa aqui; o check-v4 confere que bate)
// 800×500 pontos = 400 colunas de braille (2×4 pontos por caractere); cinco camadas de cor, do fundo ao brilho.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const W = 1600
const H = 1000
const DOT = 2
const DW = W / DOT
const DH = H / DOT
// A geometria do braille da Maré (hooks/scenes.ts) foi medida com 4 por ponto: tudo escala por K.
const K = DOT / 4
const STEPS = 5
// Até quantos caracteres vazios um trecho de <text> atravessa antes de abrir outro (menos elementos, mais caracteres).
const GAP = Number(process.env.GAP ?? 20)

function unit(index, salt) {
  let v = (Math.imul(index, 374761393) + Math.imul(salt, 668265263)) | 0
  v = Math.imul(v ^ (v >>> 13), 1274126177)
  v ^= v >>> 16
  return (v >>> 0) / 4294967296
}
const r1 = n => Math.round(n * 10) / 10
const smooth = t => t * t * (3 - 2 * t)
const clamp = t => Math.max(0, Math.min(1, t))

const BAYER = (() => {
  let m = [0]
  for (let n = 1; n < 8; n *= 2) {
    const next = new Array(4 * n * n).fill(0)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const v = 4 * m[y * n + x]
        next[y * 2 * n + x] = v
        next[y * 2 * n + x + n] = v + 2
        next[(y + n) * 2 * n + x] = v + 3
        next[(y + n) * 2 * n + x + n] = v + 1
      }
    m = next
  }
  return m
})()
const bayer = (x, y) => (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64
// A mesma matriz deslocada: decide a cor sem repetir o desenho que decidiu o ponto.
const bayer2 = (x, y) => bayer(x + 3, y + 5)

/** Ruído de valor suave em células de `cell` pontos. */
function noise(x, y, cell, salt) {
  const fx = x / cell
  const fy = y / cell
  const ix = Math.floor(fx)
  const iy = Math.floor(fy)
  const at = (a, b) => unit(a * 73856093 + b * 19349663, salt)
  const tx = smooth(fx - ix)
  const ty = smooth(fy - iy)
  const top = at(ix, iy) * (1 - tx) + at(ix + 1, iy) * tx
  const bottom = at(ix, iy + 1) * (1 - tx) + at(ix + 1, iy + 1) * tx
  return top * (1 - ty) + bottom * ty
}
const fbm = (x, y, salt) => 0.6 * noise(x, y, 90, salt) + 0.3 * noise(x, y, 34, salt + 1) + 0.1 * noise(x, y, 12, salt + 2)

/** Peso do miolo: 0 onde fica o texto (um retângulo de cantos suaves no meio), 1 fora dele. */
function outside(xn, yn) {
  const dx = Math.max(0, Math.abs(xn - 0.5) - 0.3) / 0.12
  const dy = Math.max(0, Math.abs(yn - 0.46) - 0.27) / 0.12
  return clamp(Math.hypot(dx, dy))
}
const rise = (d, span) => (d >= span ? 0 : smooth(1 - d / span))

/** Onde a nuvem pode ficar (0 a 1), por forma. A nuvem em si é a mesma nas duas. */
const SHAPE = {
  // Sobe do rodapé e dos cantos.
  nebulosa(xn, yn) {
    const corner = (cx, cy) => Math.exp(-((Math.hypot((xn - cx) * 1.5, yn - cy) / 0.42) ** 2))
    return Math.max(rise(1 - yn, 0.42) ** 1.2, corner(1, 0) * 0.9, corner(0, 1), rise(Math.min(xn, 1 - xn), 0.08) * 0.55)
  },
  // Filamentos em diagonal nos lados e no rodapé.
  correntes(xn, yn) {
    return Math.max(rise(Math.min(xn, 1 - xn), 0.25), rise(1 - yn, 0.32) ** 1.2 * 0.9)
  },
}

/** A nuvem: densidade e tom de cada ponto. As correntes torcem o espaço em filamentos diagonais. */
function sample(arte, x, y) {
  const xn = x / DW
  const yn = y / DH
  const shape = SHAPE[arte](xn, yn) * outside(xn, yn)
  if (shape <= 0) return { density: 0, tone: 0 }
  let cx = x
  let cy = y
  if (arte === 'correntes') {
    const wx = x + 140 * (noise(x, y, 160, 31) - 0.5)
    const wy = y + 140 * (noise(x, y, 160, 37) - 0.5)
    cx = (wx + wy) * 0.55
    cy = (wx - wy) * 2.4
  }
  const cloud = fbm(cx, cy, 11)
  let density = clamp(shape * (cloud * 1.9 - 0.35))
  let tone = clamp(0.75 * fbm(cx + 400, cy + 300, 23) + 0.45 * density - 0.15)
  // Estrelas: pontos soltos e claros onde há nuvem, mais raros longe dela.
  if (unit(y * DW + x, 71) < 0.004 * shape) (density = 1), (tone = 1)
  return { density, tone }
}

const BITS = [0x01, 0x08, 0x02, 0x10, 0x04, 0x20, 0x40, 0x80]
const BLANK = '⠀'

/** Uma camada de pontos como <text> de braille, um por trecho, com a largura travada. */
function textOf(dots) {
  let out = ''
  for (let r = 0; r * 4 < DH; r++) {
    let run = ''
    let start = 0
    let gap = 0
    const flush = () => {
      if (!run) return
      const len = run.length > 1 ? ` textLength="${r1(((run.length - 1) * 8 + 11.3) * K)}"` : ''
      out += `<text x="${r1((start * 8 - 1.5) * K)}" y="${r1((r * 16 + 11.8) * K)}"${len}>${run}</text>`
      run = ''
    }
    for (let c = 0; c * 2 < DW; c++) {
      let bits = 0
      for (let i = 0; i < 8; i++) if (dots[(r * 4 + (i >> 1)) * DW + c * 2 + (i & 1)]) bits |= BITS[i]
      if (bits) {
        if (!run) start = c
        else run += BLANK.repeat(gap)
        run += String.fromCharCode(0x2800 + bits)
        gap = 0
      } else if (run && ++gap > GAP) {
        flush()
        gap = 0
      }
    }
    flush()
  }
  return out
}

/** As cinco camadas de cor de uma forma. */
function layers(arte) {
  const dots = Array.from({ length: STEPS }, () => new Uint8Array(DW * DH))
  for (let y = 0; y < DH; y++)
    for (let x = 0; x < DW; x++) {
      const s = sample(arte, x, y)
      if (s.density <= bayer(x, y)) continue
      // Entre dois degraus vizinhos, o ponto vai para um ou outro na proporção certa (pontilhado de cor).
      const i = Math.min(STEPS - 1, Math.floor(s.tone * (STEPS - 1) + bayer2(x, y)))
      dots[i][y * DW + x] = 1
    }
  return dots.map(textOf)
}

export function gerarArte() {
  return { nebulosa: layers('nebulosa'), correntes: layers('correntes') }
}

/** O arquivo hooks/arte-dados.ts, como texto. */
export function arquivoArte() {
  const data = gerarArte()
  return (
    '// Gerado por scripts/gen-arte.mjs: não edite à mão; mude o gerador e rode `node scripts/gen-arte.mjs`.\n' +
    '// As cinco camadas de cor (do fundo ao brilho) de cada arte em braille, como <text> prontos para o SVG.\n' +
    `export const ARTE_DADOS: Record<'nebulosa' | 'correntes', readonly string[]> = ${JSON.stringify(data, null, 1)}\n`
  )
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const text = arquivoArte()
  writeFileSync(new URL('../hooks/arte-dados.ts', import.meta.url), text)
  console.log(`hooks/arte-dados.ts: ${text.length} caracteres`)
}
