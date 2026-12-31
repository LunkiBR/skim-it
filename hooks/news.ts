// Notícias da band, parte de execução: o que o app diz das outras sessões (ccd_session_mgmt), a manchete pelo
// Haiku e o clique que abre a sessão. Só a janela onde você digitou por último trabalha e mostra; as outras ficam quietas.
import { atom, read, update } from 'claude-code'

import type { Headline, KnownProject, News } from '../types'
import { home, isFocus } from './fleet'
import { getLang, tr } from './i18n'
import { endsAsking, freshRows, headlinePrompt, lastAnswer, newsOf, parseHeadline, parseKnown, projectOf, rowAt } from './newscore'
import type { DeskRow } from './newscore'

// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
export const noticias = atom({ plugin: 'skim-it', key: 'noticias' } as const, [] as News[])

export const NEWS_EVERY_MS = 15_000
const MCP_MS = 10_000 // teto de cada chamada ao app

let busy = false
let timer: { cancel(): void } | undefined
// As que você abriu por aqui: somem na hora, sem esperar o app marcar como lida. Valem até a sessão andar de novo.
const seen: Record<string, number> = {}

// Uma ferramenta do app pelo MCP da sessão. Demora sem aviso: nada que segure um hook espera por ela.
async function desk($: any, tool: string, args: Record<string, unknown>): Promise<string> {
  const late = $.clock.sleep(MCP_MS).then(() => {
    throw new Error(tr(getLang(), 'desk.timeout'))
  })
  const out = await Promise.race([$.mcp.call('ccd_session_mgmt', tool, args), late])
  const text = ((out?.content ?? []) as any[]).map(block => (block?.type === 'text' ? String(block.text ?? '') : '')).join('')
  if (out?.isError) throw new Error(text.slice(0, 200))
  return text
}

/** A manchete de uma sessão. Sem modelo, sem resposta ou fora da forma: o nome da sessão. */
async function headline($: any, row: DeskRow, rows: DeskRow[], known: KnownProject[]): Promise<Headline> {
  const lang = getLang()
  const session = String(row.title ?? '').trim() || tr(lang, 'label.session')
  const project = projectOf(row, rows, known)
  const waits = row.state === 'needs_input'
  const plain = { at: rowAt(row), projeto: project ?? tr(lang, 'label.session'), titulo: waits ? tr(lang, 'news.waits', { title: session }) : session, pergunta: waits }
  try {
    const answer = lastAnswer(await desk($, 'list_events', { session_id: row.sessionId, limit: 14 }))
    const asks = endsAsking(answer)
    // Espera por uma aprovação ou por um diálogo: a última fala não diz o que é pedido, então nada de adivinhar.
    if (!answer || (waits && !asks)) return plain
    const names = rows.flatMap(r => (r.group?.name ? [r.group.name] : []))
    const r = await $.model.complete({ model: 'haiku', effort: 'low', maxTokens: 60, prompt: headlinePrompt(session, answer, known, names, lang), timeoutMs: 12_000 })
    const made = r.isAnswered ? parseHeadline(String(r.text), asks) : null
    return made ? { at: plain.at, projeto: project ?? made.projeto, titulo: made.titulo, pergunta: asks } : { ...plain, pergunta: asks }
  } catch {
    return plain
  }
}

export async function loadNews($: any) {
  if (busy) return
  busy = true
  try {
    if (!(await isFocus($))) {
      if (((await read($, noticias)) as News[]).length > 0) await update($, noticias, () => [])
      return
    }
    const rows = JSON.parse(await desk($, 'list_sessions', { limit: 60 })) as DeskRow[]
    const fresh = freshRows(rows, await $.clock.now(), seen)
    const known = parseKnown(String(await $.fs.read((await home($)) + '/.claude/skim-it/projetos.json').catch(() => '')))
    // As manchetes ficam no store: trocar de janela não pede tudo de novo ao modelo.
    const kept = ((await $.store.get('manchetes')) ?? {}) as Record<string, Headline>
    const heads: Record<string, Headline> = {}
    const missing = fresh.filter(r => !(kept[r.sessionId]?.at === rowAt(r) && (heads[r.sessionId] = kept[r.sessionId]!)))
    await Promise.all(missing.map(async row => void (heads[row.sessionId] = await headline($, row, rows, known))))
    if (missing.length > 0) await $.store.set('manchetes', heads)
    const next = newsOf(fresh, heads, known)
    if (JSON.stringify(next) !== JSON.stringify(await read($, noticias))) await update($, noticias, () => next)
  } catch {
    // Sem as ferramentas do app (terminal, por exemplo) não há notícia, e a band não aparece.
  } finally {
    busy = false
  }
}

export function startNews($: any) {
  timer?.cancel()
  timer = $.clock.every(NEWS_EVERY_MS, () => void loadNews($))
  void loadNews($)
}

/** Clique na notícia: abre a sessão pelo link do app e tira a linha. */
export async function openNews($: any, host: string) {
  const item = ((await read($, noticias)) as News[]).find(n => n.host === host)
  if (!item) return
  seen[host] = item.at
  await update($, noticias, (all: News[]) => all.filter(n => n.host !== host))
  const link = 'claude://claude.ai/epitaxy/' + encodeURIComponent(host)
  // O mod não sabe o sistema: o primeiro abridor que existir leva o link (Windows, macOS, Linux).
  for (const argv of [['rundll32', 'url.dll,FileProtocolHandler', link], ['open', link], ['xdg-open', link]]) {
    const out = await $.process.run(argv, { timeoutMs: 8000 }).catch(() => undefined)
    if (out?.exitCode === 0) return
  }
}
