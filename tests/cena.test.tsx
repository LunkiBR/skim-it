// O fundo não pisca: repouso só depois de 5 s sem turno e sem agente em segundo plano, e o amarelo do
// pedido de permissão só depois de 5 s aberto (o classificador do modo automático decide antes).
// Rodar: claude plugin test .
import { expect, mock, test } from 'claude-code/testing'

const ALT = { idle: /^Fundo fosco na cor/, working: /trabalhando$/, waiting: /espera você$/ }

function engine(on: any, agents: { id: string; status: string }[] = []) {
  on('store.get', () => ({ value: undefined }))
  on('agent.list', () => ({ value: agents }))
  on('env.get', () => ({ value: undefined }))
  on('turn.start', (_: unknown, e: any) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  return mock.clock(on, { now: 1_000_000 })
}

async function scene($: any) {
  const ui = await $.ui.mount({ plugin: 'skim-it', surface: 'desktop', component: 'Backdrop', requestId: 'fundo', props: { plugin: 'skim-it', scene: 'skim-it-fosco' } })
  const svg = await ui.find({ type: 'Svg' })
  // Issue #1: como quadro interativo, a cena recarregava a cada troca de estado e o fundo piscava vazio.
  expect(svg?.props.isInteractive).toBeUndefined()
  const alt = String(svg?.props.alt)
  await ui.unmount()
  return alt
}

const start = ($: any, turnId: string) => $.turn.start({ text: '', turnId })
const done = ($: any, turnId: string) => $.turn.complete({ answer: 'ok', durationMs: 1000, isAborted: false, turnId, reason: 'answer' })

test('o turno curto que a notificação abre logo depois não pisca o repouso', async ($, on) => {
  const clock = engine(on)
  await start($, 't1')
  expect(await scene($)).toMatch(ALT.working)
  await done($, 't1')
  await clock.advance(2000)
  expect(await scene($)).toMatch(ALT.working)
  await start($, 't2')
  await clock.advance(1000)
  await done($, 't2')
  await clock.advance(4000)
  expect(await scene($)).toMatch(ALT.working)
  await clock.advance(1500)
  expect(await scene($)).toMatch(ALT.idle)
})

test('com agente em segundo plano, o fim do turno não vira repouso', async ($, on) => {
  const agents = [{ id: 'a1', status: 'running' }]
  const clock = engine(on, agents)
  await start($, 't1')
  await done($, 't1')
  await clock.advance(20_000)
  expect(await scene($)).toMatch(ALT.working)
  // O agente termina e a notificação abre um turno; no fim dele já não há nada rodando.
  agents.length = 0
  await start($, 't2')
  await done($, 't2')
  await clock.advance(5500)
  expect(await scene($)).toMatch(ALT.idle)
})

test('o pedido de permissão só acende o amarelo depois de 5 s aberto', async ($, on) => {
  const clock = engine(on)
  on('tool.check', () => ({ decision: 'ask' }))
  await start($, 't1')
  await $.tool.check({ tool: 'Bash', input: { command: 'ls' } })
  await clock.advance(4500)
  expect(await scene($)).toMatch(ALT.working)
  await clock.advance(1000)
  expect(await scene($)).toMatch(ALT.waiting)
})

// O registro do engine decide a espera: o classificador demorando mais de 5 s não acende o amarelo,
// e só um prompt esperando você (waiting) o faz (pedido de 2026-12-02).
test('com session.state, só o prompt esperando você acende o amarelo, não a demora do classificador', async ($, on) => {
  const clock = engine(on)
  on('tool.check', () => ({ decision: 'ask' }))
  on('session.state', (_: unknown, e: any) => ({ status: e.status }))
  await $.session.state({ status: 'busy' })
  await start($, 't1')
  await $.tool.check({ tool: 'Bash', input: { command: 'ls' } })
  await clock.advance(20_000)
  expect(await scene($)).toMatch(ALT.working)
  await $.session.state({ status: 'waiting', waitingFor: 'permission prompt' })
  expect(await scene($)).toMatch(ALT.waiting)
  await $.session.state({ status: 'busy' })
  expect(await scene($)).toMatch(ALT.working)
})

// Visto em 2026-12-02: o classificador aprova na hora, mas o comando longo segue rodando; o tool.run (depois
// do tool.check) responde o pedido, e o amarelo não acende aos 5 s.
test('sem session.state, o pedido aprovado que vira comando longo não acende o amarelo', async ($, on) => {
  const clock = engine(on)
  on('tool.check', () => ({ decision: 'ask' }))
  on('tool.run', () => ({ result: '' }))
  await start($, 't1')
  await $.tool.check({ tool: 'Bash', input: { command: 'npm run typecheck' } })
  await clock.advance(1000)
  await $.tool.run({ tool: 'Bash', command: 'npm run typecheck', tool_use_id: 'u1' })
  await clock.advance(20_000)
  expect(await scene($)).toMatch(ALT.working)
})
