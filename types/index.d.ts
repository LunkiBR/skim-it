/** Uma sessão aberta do skim-it, como fica em ~/.claude/skim-it/fleet/<id>.json. */
export type PeerFile = {
  id: string
  root: string // diretório comum do git, ou a pasta
  label: string // nome do projeto
  startedAt: number
  typedAt: number // seu último pedido nesta janela
  updatedAt: number
}

/** Uma notícia da band: outra sessão que espera você, falhou ou terminou e você não leu. */
export type News = { host: string; at: number; projeto: string; hue: number; titulo: string; pergunta: boolean; falhou: boolean }

/** A manchete guardada de uma sessão; vale enquanto a última atividade dela for `at`. */
export type Headline = { at: number; projeto: string; titulo: string; pergunta: boolean }

/** Um projeto de ~/.claude/skim-it/projetos.json: nome, cor e outros nomes que o título de uma sessão pode trazer. */
export type KnownProject = { nome: string; matiz?: number; apelidos: string[] }

// Uma entrada da lista aberta: o que o modelo disse entre ferramentas, ou uma ferramenta.
export type Entry = { kind: 'say'; text: string } | { kind: 'tool'; tool: string; gist: string; failed: boolean }

// Um turno terminado cujo trabalho a linha recolhe.
// items: o que o turno desenhou: 't:<texto>' (passo), 'u:<tool_use_id>' (ferramenta),
// 'r:<id da mensagem>' (bloco desenhado, inclusive o resumo que o Desktop mostra no lugar da narração).
export type DoneTurn = {
  durationMs: number
  steps: number
  failures: number
  files: number
  items: string[]
  first: string
  final: string
  log: Entry[]
}

export type Intensidade = 'vibrante' | 'denso'

/** Estado do projeto desta sessão, lido de `.claude/skim-it.json` e da raiz do git. */
export type ProjectState = { root: string; hue: number; accent?: string; intensidade?: Intensidade; tipo: 'projeto' | 'espaço'; hasConfig: boolean }

/** Cartão de ajustes: inBand quando o Desktop não o desenha no lugar (cai na band), away depois de Fechar, note a resposta da cor do projeto. */
export type CartaoState = { inBand: boolean; away: boolean; note: string }

declare module 'claude-code' {
  interface PluginState {
    // tipografia: títulos e réguas na resposta.
    // turns: turnos terminados cujo trabalho a linha recolhe; open: ids abertos; densidade: compacto | equilibrado | detalhado.
    // peers: as sessões abertas, lidas de ~/.claude/skim-it/fleet; turnoVivo: turno da conversa principal rodando;
    // noticias: o que a band conta das outras sessões; listaAberta: a lista delas aberta;
    // projeto: raiz, matiz, acento, intensidade e tipo; cartao: o cartão de ajustes (/skim-it).
    'skim-it': {
      tipografia: boolean
      turns: Record<string, DoneTurn>
      open: string[]
      densidade: string
      peers: PeerFile[]
      noticias: News[]
      listaAberta: boolean
      turnoVivo: boolean
      projeto: ProjectState
      cartao: CartaoState
    }
  }
}
