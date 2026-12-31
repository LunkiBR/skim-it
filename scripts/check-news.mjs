// Testes das notícias da band (hooks/newscore.ts): quem é novidade, de que projeto é e a manchete.
// Uso: node --import ./scripts/register.mjs scripts/check-news.mjs
import assert from 'node:assert/strict'
import { demoNews, endsAsking, freshRows, headlinePrompt, lastAnswer, newsBar, newsFill, newsHue, newsOf, parseHeadline, parseKnown, projectOf, rowAt } from '../hooks/newscore'
import { contrast } from '../hooks/v4'

const cases = []
const test = (name, fn) => cases.push([name, fn])

const NOW = Date.parse('2027-01-10T12:00:00Z')
const row = (id, min, o = {}) => ({ sessionId: id, title: 'Sessão ' + id, state: 'unread', lastActivityAt: new Date(NOW - min * 60_000).toISOString(), group: null, ...o })
const KNOWN = parseKnown('[{"nome":"Loja","matiz":201,"apelidos":["Vitrine"]},{"nome":"Agenda"}]')

test('novidade: não lida, falha ou espera, em 24 h, que você não abriu; a mais nova primeiro', () => {
  const rows = [row('velha', 25 * 60), row('b', 9), row('a', 2, { state: 'needs_input' }), row('lida', 1, { state: 'idle' }), row('roda', 1, { state: 'working' }), row('arq', 1, { isArchived: true }), row('c', 20, { state: 'failed' })]
  assert.deepEqual(freshRows(rows, NOW, {}).map(r => r.sessionId), ['a', 'b', 'c'])
  // Aberta por aqui some; se andar de novo, volta.
  assert.deepEqual(freshRows(rows, NOW, { b: rowAt(row('b', 9)), c: 1 }).map(r => r.sessionId), ['a', 'c'])
})

test('projetos.json: lixo vira lista vazia, item torto cai, matiz dá a volta', () => {
  for (const bad of ['', '{', '{}', 'null', '[1,null,{"nome":""}]']) assert.deepEqual(parseKnown(bad), [])
  assert.deepEqual(parseKnown('[{"nome":" Loja ","matiz":-15,"apelidos":["x",3,""]}]'), [{ nome: 'Loja', matiz: 345, apelidos: ['x'] }])
})

test('projeto: seção da barra, nome ou apelido no título (palavra inteira, sem acento), depois a sessão mãe', () => {
  const mae = row('mae', 5, { group: { name: 'Loja' } })
  const filha = row('filha', 5, { nestedUnder: 'mae' })
  const eu = row('eu', 5, { nestedUnder: 'eu' })
  const rows = [mae, filha, eu]
  assert.equal(projectOf(mae, rows, KNOWN), 'Loja')
  assert.equal(projectOf(filha, rows, KNOWN), 'Loja')
  assert.equal(projectOf(eu, rows, KNOWN), undefined)
  assert.equal(projectOf(row('x', 1, { title: 'Fotos da vitríne nova' }), rows, KNOWN), 'Loja')
  assert.equal(projectOf(row('x', 1, { title: 'Lojas parceiras' }), rows, KNOWN), undefined)
  assert.equal(projectOf(row('x', 1, { group: { name: 'Outra' } }), rows, KNOWN), 'Outra')
  // Duas sessões que se apontam não travam.
  assert.equal(projectOf(row('p', 1, { nestedUnder: 'q' }), [row('p', 1, { nestedUnder: 'q' }), row('q', 1, { nestedUnder: 'p' })], KNOWN), undefined)
})

test('cor: a do arquivo, senão sempre a mesma pelo nome; texto branco a 4,5:1 sobre toda cor cheia', () => {
  assert.equal(newsHue('loja', KNOWN), 201)
  assert.equal(newsHue('Agenda', KNOWN), newsHue('agenda', []))
  for (let hue = 0; hue < 360; hue += 5) {
    assert.ok(contrast('#ffffff', newsFill(hue)) >= 4.5, 'matiz ' + hue)
    assert.match(newsBar(hue), /^#[0-9a-f]{6}$/)
  }
})

test('última fala: o que a sessão disse no fim; ferramenta depois dela é outra espera', () => {
  const head = 'Session "x" (idle) - showing 14\n\n'
  assert.equal(lastAnswer(head + '[user] oi\n[assistant] (called Bash)\n[assistant] Feito.\n\n- a\n[nota] b\n[result] done (success), 1 turns'), 'Feito.\n\n- a\n[nota] b')
  assert.equal(lastAnswer(head + '[assistant] Vou ver.\n[assistant] (called AskUserQuestion)'), '')
  assert.equal(lastAnswer(head + '[user] oi'), '')
  assert.equal(lastAnswer(''), '')
})

test('endsAsking: pergunta no fim, com fecha-aspas ou negrito depois', () => {
  for (const yes of ['Posso?', 'Posso publicar? ', '**Posso?**', 'Digo "sim"?', '"Posso?"']) assert.ok(endsAsking(yes), yes)
  for (const no of ['', 'Feito.', 'Posso? Já fiz.']) assert.ok(!endsAsking(no), no)
})

test('pedido da manchete: pergunta só quando a resposta termina perguntando; chave na resposta não some', () => {
  const ask = headlinePrompt('S', 'Tudo pronto {x}. Posso publicar?', KNOWN, ['Loja', 'Blog'], 'pt')
  assert.ok(ask.includes('Loja (Vitrine); Agenda; Loja; Blog') && ask.includes('termina pedindo uma decisão') && ask.includes('{x}'))
  const tell = headlinePrompt('S', 'a'.repeat(700) + 'FIM', [], [], 'en')
  assert.ok(tell.includes('Say only what changed') && tell.includes('FIM') && !/\{\w+\}/.test(tell))
})

test('manchete: só a linha "projeto | título"; a interrogação segue o código, não o modelo', () => {
  assert.deepEqual(parseHeadline('Loja | Site novo no ar.', false), { projeto: 'Loja', titulo: 'Site novo no ar' })
  assert.deepEqual(parseHeadline('"Loja | Publico o site novo"\nresto', true), { projeto: 'Loja', titulo: 'Publico o site novo?' })
  assert.deepEqual(parseHeadline('Loja | Site novo no ar?', false), { projeto: 'Loja', titulo: 'Site novo no ar' })
  for (const bad of ['', 'Site novo no ar', 'Loja | ok', 'Loja | ' + 'a'.repeat(61), 'a | b | c d e f g h']) assert.equal(parseHeadline(bad, false), null, bad)
})

test('ordem: perguntas primeiro, depois a mais nova; manchete de outro instante não vale', () => {
  const rows = [row('a', 2), row('b', 9), row('c', 20), row('d', 3)]
  const head = (id, min, pergunta = false) => ({ at: rowAt(row(id, min)), projeto: 'Loja', titulo: id, pergunta })
  const news = newsOf(rows, { a: head('a', 2), b: head('b', 9), c: head('c', 20, true), d: head('d', 4) }, KNOWN)
  assert.deepEqual(news.map(n => n.titulo), ['c', 'a', 'b'])
  assert.equal(news[0].hue, 201)
  assert.ok(demoNews(NOW, 'en').length > 1 && demoNews(NOW, 'pt')[0].pergunta)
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
