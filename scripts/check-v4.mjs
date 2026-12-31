// Testes do sistema de cor v4 (hooks/v4.ts): contraste dos números, tintas e o SVG com as duas paletas.
// Uso: node --import ./scripts/register.mjs scripts/check-v4.mjs
import assert from 'node:assert/strict'
import { blockPiece } from '../hooks/desenho.ts'
import { ambientScene } from '../hooks/ambient.ts'
import { ARTES, parseArte } from '../hooks/braille.ts'
import { readFileSync } from 'node:fs'
import { arquivoArte } from './gen-arte.mjs'
import { textWidth } from '../hooks/measure.ts'
import { tokens, numeral, contrast, inkFor, svg, themeAnchors, sessionTint, PRIMARY_NEUTRAL } from '../hooks/v4.ts'

const cases = []
const test = (name, fn) => cases.push([name, fn])
const HUES = [0, 30, 60, 85, 128, 185, 200, 250, 300, 350]

test('números da sessão: 4,5:1 sobre app, s2, s3, s4 e project/3 nos dois modos (10 sessões, todos os matizes)', () => {
  for (const dark of [true, false])
    for (const hue of HUES) {
      const k = tokens(hue, dark)
      for (let i = 0; i < 10; i++)
        for (const bg of ['app', 's2', 's3', 's4', 'p3']) {
          const c = contrast(k['n' + i], k[bg])
          assert.ok(c >= 4.5, `${dark ? 'escuro' : 'claro'} matiz ${hue} sessão ${i + 1} sobre ${bg}: ${c.toFixed(2)}:1`)
        }
    }
})

test('os neutros sobem no escuro e descem no claro; a décima sessão é neutra', () => {
  const d = tokens(250, true)
  const l = tokens(250, false)
  assert.ok(d.app < d.s2 && d.s2 < d.s3 && d.s3 < d.s4 && d.s4 < d.s5 && d.s5 < d.b6)
  assert.ok(l.app < l.s2 && l.s2 > l.s3 && l.s3 > l.s4 && l.s4 > l.s5 && l.s5 > l.b6)
  assert.equal(numeral(9, true), numeral(12, true))
  assert.notEqual(numeral(0, true), numeral(1, true))
})

test('texto: forte, secundário e fraco sobre os neutros e o projeto', () => {
  for (const dark of [true, false])
    for (const hue of HUES) {
      const k = tokens(hue, dark)
      const tag = `${dark ? 'escuro' : 'claro'} ${hue}`
      for (const bg of ['app', 's2', 's3']) {
        assert.ok(contrast(k.strong, k[bg]) >= 7, `forte ${bg} ${tag}`)
        assert.ok(contrast(k.sec, k[bg]) >= 4.5, `secundário ${bg} ${tag}`)
      }
      assert.ok(contrast(k.weak, k.s3) >= 4.5, `fraco s3 ${tag}: ${contrast(k.weak, k.s3).toFixed(2)}`)
      assert.ok(contrast(k.p12, k.p3) >= 7, `p12 sobre p3 ${tag}`)
      assert.ok(contrast(k.p11, k.p3) >= 4.5, `p11 sobre p3 ${tag}: ${contrast(k.p11, k.p3).toFixed(2)}`)
      assert.ok(contrast(k.a11, k.s3) >= 4.5, `a11 sobre s3 ${tag}: ${contrast(k.a11, k.s3).toFixed(2)}`)
      assert.ok(contrast(k.pink, k.p9) >= 4.5, `tinta sobre project/9 ${tag}: ${contrast(k.pink, k.p9).toFixed(2)}`)
    }
})

test('inkFor escolhe o de maior contraste e tokens devolve hex', () => {
  assert.equal(inkFor('#000000'), '#ffffff')
  assert.notEqual(inkFor('#ffffff'), '#ffffff')
  for (const v of Object.values(tokens(250, true))) assert.match(v, /^#[0-9a-f]{6}$/)
})

test('svg: só as classes usadas e duas paletas', () => {
  const s = svg(40, 20, `<rect class="f-s3 s-b6" width="40" height="20"/>`, 250)
  assert.match(s, /\.f-s3\{fill:#/)
  assert.match(s, /\.s-b6\{stroke:#/)
  assert.match(s, /prefers-color-scheme: light/)
  assert.ok(!s.includes('f-a9'), 'classe não usada fica de fora')
  assert.ok(!s.includes(String.fromCharCode(0x2014)))
})

test('âncoras do tema: o texto principal tem 7:1 em todas as superfícies', () => {
  for (const dark of [true, false]) {
    const a = themeAnchors(dark)
    for (const s of ['surface-0', 'surface-1', 'surface-2', 'surface-3']) assert.ok(contrast(a['text-primary'], a[s]) >= 7, `${dark} ${s}`)
    for (const s of ['surface-0', 'surface-2']) assert.ok(contrast(a['text-muted'], a[s]) >= 4.5, `${dark} muted ${s}`)
  }
  assert.equal(PRIMARY_NEUTRAL, false)
})

test('fosco: os três estados se distinguem (repouso apagado, trabalhando na cor do projeto, esperando na aurora)', () => {
  const num = (s, re) => Number(s.match(re)?.[1])
  for (const hue of [190, 272]) {
    const [idle, working, waiting] = ['idle', 'working', 'waiting'].map(state => ambientScene({ hue, state }))
    const glow = s => num(s, /\.gl\{opacity:([\d.]+)/)
    const amber = s => num(s, /\.wm\{mix-blend-mode:screen;opacity:([\d.]+)/)
    const ground = s => s.match(/\.a\{stop-color:(#[0-9a-f]{6})/)?.[1]
    assert.ok(glow(idle) <= 0.06 && amber(idle) === 0, 'repouso')
    assert.ok(glow(working) >= 0.4 && amber(working) === 0, 'trabalhando')
    assert.ok(glow(waiting) === 0 && amber(waiting) >= 0.6, 'esperando')
    assert.notEqual(ground(idle), ground(working), 'o chão muda com o trabalho')
    assert.ok([0, 1, 2, 3, 4].every(i => waiting.includes(`.w${i}{stop-color:#`)) && waiting.includes('mask="url(#am)"'), 'a aurora de cinco cores')
    assert.ok(!waiting.includes(tokens(hue, true).a9), 'o amarelo-ouro antigo saiu')
  }
})

test('hooks/arte-dados.ts é o que o scripts/gen-arte.mjs gera (rode o gerador depois de mudá-lo)', () => {
  const disk = readFileSync(new URL('../hooks/arte-dados.ts', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  assert.ok(disk === arquivoArte(), 'arte-dados.ts desatualizado: node scripts/gen-arte.mjs')
})

test('arte em braille: as duas formas, a cor segue o projeto, a espera muda o fundo inteiro e cabe na memória', () => {
  assert.equal(parseArte(undefined), 'nebulosa')
  assert.equal(parseArte('correntes'), 'correntes')
  assert.equal(parseArte('nenhuma'), null)
  assert.deepEqual(ARTES, ['nebulosa', 'correntes'])
  const body = svg => svg.slice(svg.indexOf('<g class="bf">'), svg.indexOf('<rect width="1600" height="1000" filter'))
  const fills = svg => [...svg.matchAll(/\.bf(\d)\{fill:(#[0-9a-f]{6})\}/g)].slice(0, 5).map(m => m[2])
  for (const arte of ARTES) {
    const [idle, working, waiting] = ['idle', 'working', 'waiting'].map(state => ambientScene({ hue: 250, state, arte }))
    for (const [name, svg] of Object.entries({ idle, working, waiting })) {
      // O motor recusa um Svg com mais de 131072 caracteres: passar disso apaga o fundo inteiro.
      assert.ok(svg.length < 131_072, `${arte} ${name}: ${svg.length}`)
      assert.ok(!/animation|@keyframes/.test(svg), `${arte} ${name}: o fundo é parado (animação gasta RAM)`)
    }
    assert.equal(ambientScene({ hue: 250, state: 'working', arte }), working, 'determinística')
    // A cor segue o projeto: o desenho é o mesmo, as cores mudam com o matiz.
    const other = ambientScene({ hue: 150, state: 'working', arte })
    assert.equal(body(other), body(working), `${arte}: mesmo desenho em outro projeto`)
    assert.notDeepEqual(fills(other), fills(working), `${arte}: outras cores em outro projeto`)
    // Na espera, sem a faixa no alto: a arte inteira na paleta da aurora, igual em todo projeto, e a luz de baixo.
    assert.ok(/\.wm\{mix-blend-mode:screen;opacity:0[;}]/.test(waiting), `${arte}: sem a faixa da aurora`)
    assert.deepEqual(fills(ambientScene({ hue: 150, state: 'waiting', arte })), fills(waiting), `${arte}: a espera não depende do projeto`)
    assert.ok(waiting.includes('id="bfu"') && idle.includes('id="bfu"') && !working.includes('id="bfu"'), `${arte}: luz de baixo no repouso e na espera`)
  }
  assert.notEqual(body(ambientScene({ hue: 250, state: 'working', arte: 'nebulosa' })), body(ambientScene({ hue: 250, state: 'working', arte: 'correntes' })))
  assert.ok(!ambientScene({ hue: 250, state: 'working', arte: null }).includes('class="bf"'), 'nenhuma: só o fosco')
  // O filtro do grão pesa uns 30 MB por janela: só no fosco puro, onde ele aparece.
  assert.ok(ambientScene({ hue: 250, state: 'working' }).includes('feTurbulence') && !ambientScene({ hue: 250, state: 'working', arte: 'nebulosa' }).includes('feTurbulence'))
  for (const state of ['idle', 'working', 'waiting']) assert.ok(!/animation|@keyframes/.test(ambientScene({ hue: 250, state })), `fosco ${state}: parado`)
})

test('cor por sessão: cada uma das nove tem a sua tinta, a décima não', () => {
  const tints = Array.from({ length: 9 }, (_, i) => sessionTint(i))
  assert.ok(tints.every(t => /^#[0-9a-f]{6}$/.test(t)))
  assert.equal(new Set(tints).size, 9, 'nove tintas diferentes')
  assert.equal(sessionTint(9), undefined)
})

test('bloco do projeto: nome inteiro quando cabe, cortado quando não', () => {
  assert.ok(blockPiece('skim-it', 250).source.includes('skim-it'))
  const cut = blockPiece('um projeto de nome muito comprido mesmo', 250, 80)
  assert.ok(cut.width <= 100 && !cut.source.includes('comprido mesmo'))
})

let failed = 0
for (const [name, fn] of cases) {
  try {
    fn()
    console.log('ok   ' + name)
  } catch (error) {
    failed++
    console.log('FALHA ' + name + '\n' + error.message)
  }
}
console.log(failed ? failed + ' falha(s)' : cases.length + ' ok')
process.exit(failed ? 1 : 0)
