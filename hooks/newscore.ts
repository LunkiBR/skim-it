// Notícias da band, parte pura (sem `$`, `now` entra por parâmetro): quem é novidade, de que projeto é e como a
// manchete é pedida ao modelo e conferida. Testada em scripts/check-news.mjs.
import type { Headline, KnownProject, News } from '../types'
import { tr } from './i18n'
import type { Lang } from './i18n'
import { oklchFit } from './color'
import { HOUR } from './fleetcore'
import { projectHue } from './project'

/** Sessão como vem de list_sessions, só o que o mod lê. `state` é a marca que a barra lateral do app mostra. */
export type DeskRow = {
  sessionId: string
  title?: string
  state?: string
  isArchived?: boolean
  lastActivityAt?: string
  group?: { name?: string } | null
  nestedUnder?: string
  startedBy?: string
}

export const NEWS_MS = 24 * HOUR // mais velha que isso não é notícia
export const LIST_MAX = 5
const FRESH_MAX = 12 // teto de manchetes pedidas ao modelo de uma vez
const FRESH = ['needs_input', 'failed', 'unread']

export const rowAt = (r: DeskRow): number => Date.parse(String(r.lastActivityAt ?? '')) || 0

/** As sessões com novidade (esperam você, falharam ou terminaram e você não leu), da mais nova para a mais velha. `seen` guarda as que você já abriu por aqui. */
export function freshRows(rows: DeskRow[], now: number, seen: Record<string, number>): DeskRow[] {
  return rows
    .filter(r => typeof r?.sessionId === 'string' && r.isArchived !== true && FRESH.includes(String(r.state)) && now - rowAt(r) < NEWS_MS && seen[r.sessionId] !== rowAt(r))
    .sort((a, b) => rowAt(b) - rowAt(a))
    .slice(0, FRESH_MAX)
}

/** ~/.claude/skim-it/projetos.json: [{ "nome": "Loja", "matiz": 201, "apelidos": ["vitrine"] }]. Lixo vira lista vazia; item torto cai fora. */
export function parseKnown(text: string): KnownProject[] {
  let list: unknown
  try {
    list = JSON.parse(text)
  } catch {
    return []
  }
  if (!Array.isArray(list)) return []
  return list.flatMap((o): KnownProject[] => {
    if (typeof o?.nome !== 'string' || !o.nome.trim()) return []
    const matiz = typeof o.matiz === 'number' && Number.isFinite(o.matiz) ? ((o.matiz % 360) + 360) % 360 : undefined
    const apelidos = Array.isArray(o.apelidos) ? o.apelidos.filter((a: unknown): a is string => typeof a === 'string' && a.trim() !== '') : []
    return [{ nome: o.nome.trim().slice(0, 20), matiz, apelidos }]
  })
}

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const words = (s: string) => ' ' + fold(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' '
const named = (k: KnownProject, text: string) => [k.nome, ...k.apelidos].some(a => words(text).includes(words(a)))

/** O projeto pelo que o app já diz: a seção da barra lateral, um nome conhecido no título, ou o da sessão mãe. A pasta não serve: uma sessão por SSH roda em /home. */
export function projectOf(row: DeskRow, rows: DeskRow[], known: KnownProject[], depth = 0): string | undefined {
  const section = row.group?.name?.trim()
  if (section) return known.find(k => named(k, section))?.nome ?? section
  const hit = known.find(k => named(k, row.title ?? ''))
  if (hit) return hit.nome
  const mother = depth < 5 ? rows.find(r => r.sessionId === (row.nestedUnder ?? row.startedBy)) : undefined
  return mother && mother !== row ? projectOf(mother, rows, known, depth + 1) : undefined
}

/** Matiz do projeto pelo nome, para ser o mesmo em toda janela. */
export const newsHue = (project: string, known: KnownProject[]): number => known.find(k => fold(k.nome) === fold(project))?.matiz ?? projectHue(null, fold(project))

/** A cor cheia da band (texto branco por cima, 7:1) e a da barra ao lado de cada linha. */
export const newsFill = (hue: number): string => oklchFit(0.44, 0.115, hue)
export const newsBar = (hue: number): string => oklchFit(0.74, 0.13, hue)

/** A última fala da sessão no texto que list_events devolve. Vazio quando depois dela só houve ferramenta. */
export function lastAnswer(transcript: string): string {
  const parts = transcript.split(/^\[(user|assistant|result|system|tool)\] /m)
  for (let i = parts.length - 2; i > 0; i -= 2) {
    if (parts[i] === 'result' || parts[i] === 'system') continue
    const text = parts[i + 1]!.trim()
    return parts[i] === 'assistant' && !text.startsWith('(called ') ? text : ''
  }
  return ''
}

/** A resposta termina em pergunta (aceita fecha-aspas e negrito depois do "?"). */
export const endsAsking = (answer: string): boolean => /\?[\s*_)"'”»]*$/.test(answer.trim())

/** O pedido da manchete. Se é pergunta quem decide é o código: deixado ao modelo, ele inventou uma (2026-12-31). */
export function headlinePrompt(session: string, answer: string, known: KnownProject[], names: string[], lang: Lang): string {
  const list = [...new Set([...known.map(k => k.nome + (k.apelidos.length ? ' (' + k.apelidos.join(', ') + ')' : '')), ...names])]
  const head = tr(lang, 'news.prompt', { projects: list.join('; ') || '-', mode: tr(lang, endsAsking(answer) ? 'news.ask' : 'news.tell') })
  // O texto da sessão entra por concatenação: uma chave dentro dele não pode virar lacuna do modelo.
  return head + '\n\n' + tr(lang, 'news.session') + ' ' + session + '\n' + tr(lang, 'news.start') + ' ' + answer.slice(0, 600) + '\n' + tr(lang, 'news.end') + ' ' + answer.slice(-250)
}

/** Lê "projeto | manchete". Fora da forma, null: quem chama usa o nome da sessão. */
export function parseHeadline(line: string, asks: boolean): { projeto: string; titulo: string } | null {
  const m = /^\s*([^|\n]{2,20}?)\s*\|\s*([^|\n]{8,60}?)\s*$/.exec((line.trim().split('\n')[0] ?? '').replace(/["`*]/g, ''))
  if (!m) return null
  const titulo = m[2]!.replace(/[.?]+$/, '') + (asks ? '?' : '')
  return { projeto: m[1]!, titulo }
}

/** As notícias na ordem da band: perguntas primeiro, depois a mais nova. Só entra quem já tem manchete deste instante. */
export function newsOf(rows: DeskRow[], heads: Record<string, Headline>, known: KnownProject[]): News[] {
  return rows
    .flatMap((r): News[] => {
      const h = heads[r.sessionId]
      return h && h.at === rowAt(r) ? [{ host: r.sessionId, at: h.at, projeto: h.projeto, hue: newsHue(h.projeto, known), titulo: h.titulo, pergunta: h.pergunta, falhou: r.state === 'failed' }] : []
    })
    .sort((a, b) => Number(b.pergunta) - Number(a.pergunta) || b.at - a.at)
}

/** Notícias de exemplo (/skim-it demo), para ver e gravar a band sem abrir várias sessões. */
export function demoNews(now: number, lang: Lang): News[] {
  const min = 60_000
  return ([['Loja', 201, 'demo.1', 1, true], ['Agenda', 290, 'demo.2', 3, false], ['Loja', 201, 'demo.3', 9, false], ['Blog', 345, 'demo.4', 26, false]] as const).map(([projeto, hue, key, ago, pergunta], i) => ({
    host: 'demo-' + i, at: now - ago * min, projeto, hue, titulo: tr(lang, key), pergunta, falhou: false,
  }))
}
