// O cartão de ajustes desenha um botão por cor (e Automática) e a escolha do projeto vem do store.
// Rodar: claude plugin test .
import { expect, test } from 'claude-code/testing'

const ROOT = 'C:/Projetos/exemplo'
const CORES = ['Verde-água', 'Ciano', 'Azul-céu', 'Azul', 'Índigo', 'Violeta', 'Roxo', 'Magenta', 'Rosa', 'Automática']

function engine(on: any, own?: number) {
  on('state.get', (_: unknown, e: any, next: any) =>
    e.key === 'projeto' ? { value: { value: { root: ROOT, hue: 270, tipo: 'projeto', hasConfig: false }, version: 1 } } : next(e),
  )
  on('store.get', (_: unknown, e: any) => ({ value: e.key === 'cor:' + ROOT ? own : undefined }))
  on('agent.list', () => ({ value: [] }))
}

async function card($: any) {
  return $.ui.mount({ plugin: 'skim-it', surface: 'desktop', component: 'Placed', requestId: 'cartao', props: { plugin: 'skim-it', id: 'skim-it-ajustes', bodyColumns: 120 } })
}

// `find` filtra pelo texto do botão (o filtro por props não separa um botão de outro).
const button = (ui: any, label: string) => ui.find({ type: 'Button', text: new RegExp('^' + label + '$') })

test('o cartão tem um botão por cor, com o nome', async ($, on) => {
  engine(on)
  const ui = await card($)
  for (const label of CORES) expect((await button(ui, label))?.text, label).toBe(label)
  await ui.unmount()
})

test('sem escolha, só Automática é o botão cheio', async ($, on) => {
  engine(on)
  const ui = await card($)
  expect((await button(ui, 'Automática'))?.props.variant).toBe('primary')
  expect((await button(ui, 'Índigo'))?.props.variant).toBe('secondary')
  await ui.unmount()
})

test('com uma cor escolhida, só o botão dela é o cheio', async ($, on) => {
  engine(on, 270)
  const ui = await card($)
  expect((await button(ui, 'Índigo'))?.props.variant).toBe('primary')
  expect((await button(ui, 'Azul'))?.props.variant).toBe('secondary')
  expect((await button(ui, 'Automática'))?.props.variant).toBe('secondary')
  await ui.unmount()
})

test('a arte do fundo: Nebulosa por padrão, e um clique em Correntes guarda a escolha', async ($, on) => {
  engine(on)
  const saved: [string, unknown][] = []
  on('store.set', (_: unknown, e: any) => {
    saved.push([e.key, e.value])
    return { value: undefined }
  })
  const ui = await card($)
  expect((await button(ui, 'Nebulosa'))?.props.variant).toBe('primary')
  expect((await button(ui, 'Correntes'))?.props.variant).not.toBe('primary')
  expect((await button(ui, 'Nenhuma'))?.text).toBe('Nenhuma')
  await $.ui.press({ plugin: 'skim-it', key: 'skim-c-arte-correntes', surface: 'desktop' })
  expect(saved).toContainEqual(['fundoArte', 'correntes'])
  await ui.unmount()
})

test('um clique numa cor guarda a escolha do projeto e refaz o look', async ($, on) => {
  engine(on)
  const saved: [string, unknown][] = []
  let looks = 0
  on('store.set', (_: unknown, e: any) => {
    saved.push([e.key, e.value])
    return { value: undefined }
  })
  on('session.cwd', () => ({ value: ROOT }))
  on('process.run', () => ({ value: { exitCode: 1, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('fs.read', () => {
    throw new Error('sem arquivo')
  })
  on('session.surfaces', () => ({ value: ['desktop'] }))
  on('ui.toast', (_: unknown, e: any) => {
    throw new Error('toast: ' + JSON.stringify(e))
  })
  on('theme.set', () => {
    looks++
    return { value: { isDrawn: true, reason: '', requestId: 'tema' } }
  })
  const ui = await card($)
  await $.ui.press({ plugin: 'skim-it', key: 'skim-c-cor-270', surface: 'desktop' })
  expect(saved).toContainEqual(['cor:' + ROOT, 270])
  expect(looks).toBeGreaterThan(0)
  await $.ui.press({ plugin: 'skim-it', key: 'skim-c-cor-auto', surface: 'desktop' })
  expect(saved).toContainEqual(['cor:' + ROOT, 'auto'])
  await ui.unmount()
})
