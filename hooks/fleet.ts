// As sessões abertas, parte de execução: cada uma grava o próprio PeerFile em ~/.claude/skim-it/fleet/<id>.json
// (batimento de 30 s) e lê os das outras a cada 5 s. Serve para duas coisas: em qual janela você digitou por último
// (só ela mostra as notícias) e o tom desta sessão entre as do projeto. A lógica pura mora em fleetcore.ts.
import { atom, read, update } from 'claude-code'

import { TODAY_MS, focusId, normPath, parsePeer, sessionLabel } from './fleetcore'
import type { PeerFile } from './fleetcore'
import { getLang } from './i18n'

// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
export const peers = atom({ plugin: 'skim-it', key: 'peers' } as const, [] as PeerFile[])
// Turno da conversa principal rodando; vive no atom para sobreviver a um recarregamento.
export const turnoVivo = atom({ plugin: 'skim-it', key: 'turnoVivo' } as const, false)

const HEARTBEAT_MS = 30_000
const SWEEP_MS = 5_000

const me = { id: '', root: '', cwd: '', label: '', startedAt: 0, typedAt: 0 }
let running = { agents: 0, shells: 0 } // o que segue em segundo plano depois do turno
let isStarting = false
let timers: { cancel(): void }[] = []

export const myId = () => me.id

export async function home($: any): Promise<string> {
  return String((await $.env.get('USERPROFILE')) ?? (await $.env.get('HOME')) ?? '').replace(/\\/g, '/')
}
async function fleetDir($: any): Promise<string> {
  return (await home($)) + '/.claude/skim-it/fleet'
}

// Raiz do projeto: o diretório comum do git (worktrees caem no mesmo projeto); fora do git, a pasta.
export async function rootOf($: any, cwd: string): Promise<string> {
  try {
    const out = await $.process.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd, timeoutMs: 8000 })
    const common = out.exitCode === 0 ? String(out.stdout).trim() : ''
    return normPath(common ? common.replace(/[\\/]\.git[\\/]?$/, '') : cwd)
  } catch {
    return normPath(cwd)
  }
}

async function publish($: any) {
  if (!me.id) return
  try {
    const cwd = String(await $.session.cwd()).replace(/\\/g, '/')
    if (cwd !== me.cwd) {
      me.cwd = cwd
      me.root = await rootOf($, cwd)
      me.label = sessionLabel(cwd, (await $.session.repo().catch(() => null))?.name, getLang())
    }
    const mine: PeerFile = { id: me.id, root: me.root, label: me.label, startedAt: me.startedAt, typedAt: me.typedAt, updatedAt: await $.clock.now() }
    await $.fs.write((await fleetDir($)) + '/' + me.id + '.json', JSON.stringify(mine))
    await update($, peers, (all: PeerFile[]) => [...all.filter(p => p.id !== me.id), mine])
  } catch {
    // a frota é um extra: nunca derruba a sessão
  }
}

// Lê os arquivos das outras sessões; esvazia os de sessões sem sinal há mais de 24 h ($.fs não apaga).
// Arquivo meio escrito mantém o par anterior; o atom só muda quando o conteúdo mudou (nada redesenha à toa).
async function sweep($: any) {
  try {
    const dir = await fleetDir($)
    const now = await $.clock.now()
    const entries = (await $.fs.list(dir).catch(() => [])) as any[]
    const prev = (await read($, peers)) as PeerFile[]
    const found = prev.filter(p => p.id === me.id)
    for (const entry of entries) {
      const name = String(entry.name)
      if (entry.kind !== 'file' || !name.endsWith('.json')) continue
      const id = name.slice(0, -'.json'.length)
      if (id === me.id) continue
      const peer = entry.size === 0 ? null : parsePeer(String(await $.fs.read(dir + '/' + name).catch(() => '')))
      if (!peer) {
        const was = prev.find(p => p.id === id)
        if (was && now - was.updatedAt <= TODAY_MS) found.push(was)
      } else if (now - peer.updatedAt > TODAY_MS) await $.fs.write(dir + '/' + name, '').catch(() => undefined)
      else if (peer.id !== me.id) found.push(peer)
    }
    const byId = (a: PeerFile, b: PeerFile) => a.id.localeCompare(b.id)
    found.sort(byId)
    if (JSON.stringify(found) !== JSON.stringify([...prev].sort(byId))) await update($, peers, () => found)
  } catch {
    // idem
  }
}

/** Esta é a janela onde você digitou por último? */
export async function isFocus($: any): Promise<boolean> {
  return me.id !== '' && focusId((await read($, peers)) as PeerFile[], await $.clock.now()) === me.id
}

/** Um pedido seu nesta janela: ela passa a ser a das notícias. */
export async function fleetTyped($: any) {
  me.typedAt = await $.clock.now()
  await publish($)
}

// Agente ou comando ainda rodando em segundo plano; despertador marcado não conta, porque até ele tocar nada roda.
export const hasBackground = () => running.agents > 0 || running.shells > 0
export const fleetWorking = () => void (running = { agents: 0, shells: 0 })
// O classic.Stop pode nem chegar: um plugin de segurança de tier acima o desvia dos plugins comuns (visto em
// 2026-11-15). Os agentes vêm também de $.agent.list, no fim do turno e a cada batimento enquanto houver algum.
export function fleetStop(e: { background_tasks?: { type?: string }[] }) {
  const tasks = e.background_tasks ?? []
  const agents = tasks.filter(t => t.type === 'subagent').length
  running = { agents, shells: tasks.length - agents }
}
export async function refreshAgents($: any) {
  try {
    const list = (await $.agent.list()) as { status?: string }[]
    running.agents = list.filter(a => a.status === 'pending' || a.status === 'running' || a.status === 'waiting').length
  } catch {
    // sem a lista: fica o que o classic.Stop disse
  }
}
async function beat($: any) {
  if (running.agents) await refreshAgents($)
  await publish($)
}

// Começa a frota: identidade, primeiro batimento e os relógios. Idempotente; só session.start (e attach) chamam.
export async function startFleet($: any) {
  if (me.id || isStarting) return
  isStarting = true
  try {
    me.id = String(await $.session.id())
    // Uma sessão que acaba de abrir é a que você está olhando; vale até você digitar em outra.
    me.startedAt = me.typedAt = await $.clock.now()
    await publish($)
    await sweep($)
    timers.forEach(t => t.cancel())
    timers = [$.clock.every(HEARTBEAT_MS, () => void beat($)), $.clock.every(SWEEP_MS, () => void sweep($))]
  } catch {
    me.id = ''
  } finally {
    isStarting = false
  }
}
