// Testes da lógica das sessões abertas (hooks/fleetcore.ts) e dos caches com teto.
// Uso: node --import ./scripts/register.mjs scripts/check-fleet.mjs
import assert from 'node:assert/strict'
import { DEAD_MS, MIN, HOUR, ago, focusId, isScratch, normPath, parsePeer, sessionLabel, toneIndex } from '../hooks/fleetcore'
import { memo, addBounded } from '../hooks/cache'

const cases = []
const test = (name, fn) => cases.push([name, fn])

const NOW = 1_800_000_000_000
const peer = (o = {}) => ({ id: 's1', root: '/r/a', label: 'a', startedAt: NOW - 3 * HOUR, typedAt: NOW - 5 * MIN, updatedAt: NOW - 20_000, ...o })

test('parsePeer: lixo vira null, sem lançar; arquivo da 0.4 (sem typedAt) volta com zero', () => {
  for (const bad of ['', 'x', 'null', '[]', '{}', '{"id":""}', JSON.stringify({ ...peer(), startedAt: 'ontem' })]) assert.equal(parsePeer(bad), null)
  assert.deepEqual(parsePeer(JSON.stringify(peer())), peer())
  const { typedAt, ...old } = peer()
  assert.equal(parsePeer(JSON.stringify({ ...old, kind: 'idle' })).typedAt, 0)
})

test('focusId: a janela aberta onde você digitou por último; sessão fechada não conta', () => {
  const a = peer({ id: 'a', typedAt: NOW - MIN })
  const b = peer({ id: 'b', typedAt: NOW - 2 * MIN })
  assert.equal(focusId([b, a], NOW), 'a')
  assert.equal(focusId([b, { ...a, updatedAt: NOW - DEAD_MS - 1 }], NOW), 'b')
  assert.equal(focusId([], NOW), undefined)
})

test('ago', () => {
  assert.deepEqual([5000, 3 * MIN, 2 * HOUR, 49 * HOUR].map(ago), ['5 s', '3 min', '2 h', '2 d'])
})

test('normPath: barras, sem barra final, unidade minúscula só no Windows', () => {
  assert.equal(normPath('C:\\Projetos\\X\\'), 'c:/projetos/x')
  assert.equal(normPath('/Home/U/'), '/Home/U')
})

test('memo e addBounded: teto com descarte do mais antigo', () => {
  const m = new Map()
  for (let i = 0; i < 5; i++) memo(m, i, () => i * 2, 3)
  assert.deepEqual([...m.keys()], [2, 3, 4])
  assert.equal(memo(m, 3, () => 99, 3), 6)
  const s = new Set()
  for (let i = 0; i < 5; i++) addBounded(s, i, 3)
  assert.deepEqual([...s], [2, 3, 4])
  addBounded(s, 2, 3)
  assert.deepEqual([...s], [3, 4, 2])
})

test('toneIndex: ordem por início e id, só no mesmo projeto', () => {
  const ps = [peer({ id: 'b', startedAt: 2 }), peer({ id: 'a', startedAt: 2 }), peer({ id: 'c', startedAt: 1 }), peer({ id: 'z', root: '/r/b', startedAt: 0 })]
  assert.deepEqual(toneIndex(ps, '/r/a', 'a'), { index: 1, total: 3 })
  assert.deepEqual(toneIndex(ps, '/r/a', 'c'), { index: 0, total: 3 })
  assert.deepEqual(toneIndex([], '/r/a', 'x'), { index: 0, total: 1 })
})

test('sessionLabel e chat de rascunho', () => {
  assert.equal(sessionLabel('C:\\Users\\leo\\Projetos\\Skim-It'), 'skim-it')
  assert.equal(sessionLabel('C:\\x\\y\\', 'MeuRepo'), 'meurepo')
  assert.equal(sessionLabel('C:\\Users\\leo\\AppData\\Claude\\scratch-workspaces\\abc'), 'chat')
  assert.equal(sessionLabel('/home/u/scratch-2026-11-15-ab12'), 'chat')
  assert.equal(sessionLabel('/home/u/scratch-workspaces/x', 'repo'), 'repo')
  assert.equal(sessionLabel('/home/u/.treehouse/repo/2/repo', 'repo'), 'repo#2')
  assert.equal(sessionLabel(''), 'sessão')
  assert.equal(isScratch('/home/u/projeto'), false)
})

let failed = 0
for (const [name, fn] of cases) {
  try { fn(); console.log('ok   ' + name) } catch (error) { failed++; console.log('FALHA ' + name + '\n  ' + error.message) }
}
console.log(failed ? `${failed} falha(s)` : `${cases.length} ok`)
process.exit(failed ? 1 : 0)
