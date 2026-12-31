// Lógica pura das sessões abertas, sem `$`, sem fs, sem relógio: `now` entra por parâmetro. Testada em scripts/check-fleet.mjs.
import type { PeerFile } from '../types'
export type { PeerFile } from '../types'
import { tr } from './i18n'
import type { Lang } from './i18n'

export const MIN = 60_000
export const HOUR = 60 * MIN
export const DEAD_MS = 3 * MIN // arquivo sem update há mais disso: sessão fechada (as abertas batem a cada 30 s)
export const TODAY_MS = 24 * HOUR

const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const str = (v: unknown): v is string => typeof v === 'string'

// Valida o arquivo lido do disco; nunca lança, devolve null se for lixo. `typedAt` falta nos arquivos da 0.4.
export function parsePeer(text: string): PeerFile | null {
  let o: any
  try {
    o = JSON.parse(text)
  } catch {
    return null
  }
  if (!str(o?.id) || !o.id || !str(o.root) || !num(o.startedAt) || !num(o.updatedAt)) return null
  return { id: o.id, root: o.root, label: str(o.label) ? o.label : '', startedAt: o.startedAt, typedAt: num(o.typedAt) ? o.typedAt : 0, updatedAt: o.updatedAt }
}

/** A sessão aberta em que você digitou por último. */
export function focusId(peers: PeerFile[], now: number): string | undefined {
  return peers.filter(p => now - p.updatedAt <= DEAD_MS).sort((a, b) => b.typedAt - a.typedAt || a.id.localeCompare(b.id))[0]?.id
}

// Pasta de rascunho do app: chat sem projeto.
export function isScratch(cwd: string): boolean {
  return /scratch-workspaces|\/scratch-\d{4}-\d{2}-\d{2}-/i.test(cwd.replace(/\\/g, '/'))
}

// Rótulo curto: "chat" para rascunho; nome do repo se houver; senão a última pasta; worktree do Treehouse vira "repo#2".
export function sessionLabel(cwd: string, repoName?: string, lang: Lang = 'pt'): string {
  const path = cwd.replace(/\\/g, '/').replace(/\/+$/, '')
  if (!repoName && isScratch(path)) return 'chat'
  const slot = path.match(/\/\.treehouse\/[^/]+\/(\d+)\/[^/]+/)?.[1]
  const base = (repoName || path.split('/').filter(Boolean).pop() || tr(lang, 'label.session')).toLowerCase()
  return slot ? base + '#' + slot : base
}

export function ago(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000))
  return s < 60 ? s + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : s < 86400 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + ' d'
}

// Caminho como chave de projeto: barras normais, sem barra final, minúsculo em unidade do Windows.
export const normPath = (p: string): string => {
  const s = p.replace(/\\/g, '/').replace(/\/+$/, '')
  return /^[a-z]:/i.test(s) ? s.toLowerCase() : s
}

// Índice estável da sessão entre as do mesmo projeto (início e id), para o tom ser sempre o mesmo.
export function toneIndex(peers: PeerFile[], myRoot: string, id: string): { index: number; total: number } {
  const mates = peers.filter(p => p.root === myRoot).sort((a, b) => a.startedAt - b.startedAt || a.id.localeCompare(b.id))
  return { index: Math.max(0, mates.findIndex(p => p.id === id)), total: Math.max(1, mates.length) }
}
