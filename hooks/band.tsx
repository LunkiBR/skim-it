// A band acima do prompt é uma notícia, não um painel (2026-12-31): só aparece quando outra sessão tem novidade
// (terminou, falhou ou espera você), numa linha pintada na cor do projeto dela. "+N" abre a lista; um clique abre a
// sessão; sem novidade ela some. O cartão de ajustes também cai aqui quando o Desktop não o desenha no lugar.
import { atom, read, update } from 'claude-code'

import type { News } from '../types'
import { cardBand, cardPress } from './card'
import { ago } from './fleetcore'
import { getLang, tr } from './i18n'
import { openNews } from './news'
import { LIST_MAX, demoNews, newsBar, newsFill } from './newscore'
import { toneHex } from './tom'
import { workPress } from './work'

// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
const noticias = atom({ plugin: 'skim-it', key: 'noticias' } as const, [] as News[])
const listaAberta = atom({ plugin: 'skim-it', key: 'listaAberta' } as const, false)

const P = 'skim-b-' // prefixo das keys dos botões da band

export function registerBand(on: any) {
  // Identidade: uma barra fina no tom da sessão à esquerda das suas mensagens (desktop e terminal).
  on('ui.render', { component: 'UserMessage' }, async ($: any, e: any, next: any) => {
    if (e.props?.origin?.kind !== 'composer') return next(e)
    const tone = await toneHex($).catch(() => undefined)
    const inner = await next(e)
    if (!tone) return inner
    const { Box } = $.ui.resolve(e)
    return (
      <Box flexDirection="row" columnGap={1}>
        <Box width={1} backgroundColor={tone} />
        <Box flexGrow={1} flexShrink={1}>
          {inner}
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($: any, e: any, next: any) => {
    if (e.props.hasSurvey) return next(e)
    const settings = await cardBand($, e)
    if (settings) return settings
    const lang = getLang()
    const now = await $.clock.now()
    const isDemo = (await $.store.get('demo')) === true
    const all = isDemo ? demoNews(now, lang) : ((await read($, noticias)) as News[])
    const top = all[0]
    if (!top) return next(e)
    const { Box, Text, Button } = $.ui.resolve(e)

    if ((await read($, listaAberta)) !== true || all.length === 1) {
      const fill = newsFill(top.hue)
      const line = (
        <Box flexDirection="row" alignItems="center" justifyContent="space-between" columnGap={1}>
          <Button key={P + 'n-' + top.host} plain onPress={() => {}}>
            <Text bold color="#ffffff">{top.projeto}</Text>
            <Text bold={top.pergunta} color="#ffffff" wrap="truncate">{'  ' + top.titulo}</Text>
          </Button>
          {all.length > 1 ? (
            <Button key={P + 'abre'} plain onPress={() => {}}>
              <Text color="#ffffff">{'+' + (all.length - 1)}</Text>
            </Button>
          ) : null}
        </Box>
      )
      if (e.surface !== 'desktop') return <Box backgroundColor={fill} paddingX={1}>{line}</Box>
      // O app põe uma moldura em volta da band (13 px dos lados, 15 em cima e embaixo). A cor a cobre com uma caixa
      // solta de medidas negativas, que o engine corta na borda da band. Ela pinta por cima do que está no fluxo:
      // por isso a linha também é solta, depois dela, e um espaço no fluxo segura a altura.
      return (
        <Box flexDirection="column">
          <Box position="absolute" top={-0.75} bottom={-0.75} left={-1.7} right={-1.7} backgroundColor={fill} borderStyle="round" borderColor={fill} />
          <Text> </Text>
          <Box position="absolute" top={0} bottom={0} left={0} right={0} flexDirection="column" justifyContent="center">{line}</Box>
        </Box>
      )
    }

    return (
      <Box flexDirection="column">
        {all.slice(0, LIST_MAX).map(n => (
          <Box key={P + 'l-' + n.host} flexDirection="row" alignItems="center" columnGap={1}>
            <Box width={0.4} height={0.9} flexShrink={0} backgroundColor={newsBar(n.hue)} />
            <Box width={8} flexShrink={0}>
              <Text dimColor wrap="truncate">{n.projeto}</Text>
            </Box>
            <Box flexGrow={1} flexShrink={1} minWidth={0}>
              <Button key={P + 'n-' + n.host} plain onPress={() => {}}>
                <Text bold={n.pergunta} wrap="truncate">{n.titulo}</Text>
              </Button>
            </Box>
            <Text dimColor={!n.pergunta && !n.falhou} color={n.falhou ? 'error' : n.pergunta ? 'warning' : undefined}>{n.falhou ? tr(lang, 'news.failed') : n.pergunta ? tr(lang, 'news.answer') : ago(now - n.at)}</Text>
          </Box>
        ))}
        <Box flexDirection="row" justifyContent="space-between">
          <Text dimColor>{all.length > LIST_MAX ? tr(lang, 'news.more', { n: all.length - LIST_MAX }) : ' '}</Text>
          <Button key={P + 'fecha'} plain dimColor label={tr(lang, 'news.close')} onPress={() => {}} />
        </Box>
      </Box>
    )
  })

  // Os cliques: a função do botão some num redesenho, então tudo passa por aqui, pela key.
  // É o único ui.press do mod: também atende o clique da linha de trabalho (work.tsx) e o do cartão.
  on('ui.press', async ($: any, e: any, next: any) => {
    if (await workPress($, e)) return { element: e.element }
    if (await cardPress($, e)) return { element: e.element }
    const key = String(e.element)
    if (!key.startsWith(P)) return next(e)
    const what = key.slice(P.length)
    if (what === 'abre' || what === 'fecha') await update($, listaAberta, () => what === 'abre')
    else if (what.startsWith('n-')) await openNews($, what.slice(2)).catch(() => undefined)
    $.ui.invalidate('ui.render')
    return { element: e.element }
  })
}
