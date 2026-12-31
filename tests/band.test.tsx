// A band é uma notícia: some sem novidade, conta uma sessão por linha na cor do projeto dela e o clique abre a sessão.
// Rodar: claude plugin test .
import { expect, mock, test } from 'claude-code/testing'

const NOW = Date.parse('2027-01-10T12:00:00Z')
const at = (min: number) => new Date(NOW - min * 60_000).toISOString()
const ROWS = [
  { sessionId: 'local_a', title: 'Site da vitrine', state: 'unread', lastActivityAt: at(3), group: { name: 'Loja' } },
  { sessionId: 'local_b', title: 'Agenda', state: 'unread', lastActivityAt: at(9), group: { name: 'Agenda' } },
  { sessionId: 'local_c', title: 'Lida', state: 'idle', lastActivityAt: at(1), group: null },
]
const ANSWERS: Record<string, string> = { local_a: 'Troquei o Pix de lugar.', local_b: 'Tudo certo. Posso publicar?' }

const text = (s: string) => ({ content: [{ type: 'text', text: s }] })

// O engine e o app, do tamanho que a band usa: relógio, disco vazio, as sessões e o modelo.
function engine(on: any, rows: unknown[] = ROWS) {
  const ran: string[][] = []
  const store = new Map<string, unknown>()
  on('store.get', (_: unknown, e: any) => ({ value: store.get(e.key) }))
  on('store.set', (_: unknown, e: any) => (store.set(e.key, e.value), { value: undefined }))
  on('env.get', () => ({ value: 'C:/Users/x' }))
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('session.id', () => ({ value: 'eu' }))
  on('session.cwd', () => ({ value: 'C:/x' }))
  on('session.repo', () => ({ value: null }))
  on('session.surfaces', () => ({ value: ['desktop'] }))
  on('settings.read', () => ({ value: {} }))
  on('command.register', (_: unknown, e: any) => ({ value: { command: e.name } }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 't' } }))
  on('ui.status', () => ({ value: undefined }))
  on('fs.list', () => ({ value: [] }))
  on('fs.read', () => ({ value: '' }))
  on('fs.exists', () => ({ value: false }))
  on('fs.write', () => ({ value: undefined }))
  on('process.run', (_: unknown, e: any) => (ran.push(e.argv), { value: { exitCode: e.argv[0] === 'rundll32' ? 0 : 1, stdout: '', stderr: '' } }))
  on('mcp.call', (_: unknown, e: any) => ({ value: text(e.tool === 'list_sessions' ? JSON.stringify(rows) : '[user] vai\n[assistant] ' + ANSWERS[e.args.session_id] + '\n[result] done (success), 1 turns') }))
  on('model.complete', (_: unknown, e: any) => ({ value: { isAnswered: true, text: e.prompt.includes('Posso publicar') ? 'Agenda | Publico a agenda nova' : 'Loja | Pix no lugar certo.' } }))
  const clock = mock.clock(on, { now: NOW })
  return { ran, clock }
}

const band = ($: any) => $.ui.mount({ plugin: 'skim-it', surface: 'desktop', component: 'AbovePrompt', requestId: 'band', props: { bodyColumns: 120, hasSurvey: false } })

test('a pergunta vem na frente, o "+1" abre a lista e o clique abre a sessão e tira a linha', async ($, on) => {
  const { ran, clock } = engine(on)
  await $.session.start({ source: 'startup', cwd: 'C:/x' } as any)
  await clock.advance(20_000)
  const ui = await band($)
  expect(await ui.find({ text: /Publico a agenda nova\?/ })).toBeDefined()
  expect(await ui.find({ text: /Pix no lugar certo/ })).toBeUndefined()
  await ui.press({ key: 'skim-b-abre' })
  expect(await ui.find({ text: /Pix no lugar certo/ })).toBeDefined()
  await ui.press({ key: 'skim-b-n-local_b' })
  expect(ran.some(a => a[0] === 'rundll32' && a[2] === 'claude://claude.ai/epitaxy/local_b')).toBe(true)
  expect(await ui.find({ text: /Publico a agenda nova/ })).toBeUndefined()
  expect(await ui.find({ text: /Pix no lugar certo/ })).toBeDefined()
  await ui.unmount()
})

test('sem novidade, a band não desenha nada', async ($, on) => {
  const { clock } = engine(on, [ROWS[2]])
  on('ui.render', ($: any, e: any) => {
    const { Text } = $.ui.resolve(e)
    return <Text>app</Text>
  })
  await $.session.start({ source: 'startup', cwd: 'C:/x' } as any)
  await clock.advance(20_000)
  const ui = await band($)
  expect(await ui.find({ type: 'Button' })).toBeUndefined()
  expect(await ui.find({ text: /^app$/ })).toBeDefined()
  await ui.unmount()
})
