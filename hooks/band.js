"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerBand = registerBand;
// Band acima do prompt (v4, 2026-11-15): faixa no matiz do projeto com o número da sessão e o estado desta
// sessão, aviso de quem espera, frota (chips com número e estado, em quatro larguras), linha Git e o painel
// das sessões do projeto, que abre no lugar. No celular só o chip, o ponto e a palavra de estado.
// O Desktop desenha só o `label` de um botão e uma Box não tem raio nem ícone dentro: faixa, chips, Git e
// peças do painel são SVG (hooks/desenho.ts); as ações são botões nativos.
//
// Claro ou escuro: nenhum hook de desenho recebe o esquema de cores (AbovePrompt e Placed não trazem
// colorScheme nem isDark; só o Backdrop lê `overrideColorScheme`, que este mod não define). O SVG leva as
// duas paletas e o `prefers-color-scheme` escolhe (hooks/v4.ts, como o fundo em ambient.ts); Box e Text usam
// chaves do tema (subtle, warning, dimColor), que seguem o look nos dois modos. Sem fundo na Box: não há
// chave de tema para a superfície, e um hex fixo erraria um dos modos.
var claude_code_1 = require("claude-code");
var color_1 = require("./color");
var card_1 = require("./card");
var desenho_1 = require("./desenho");
var desenhar_1 = require("./desenhar");
var fleet_1 = require("./fleet");
var fleetcore_1 = require("./fleetcore");
var gitinfo_1 = require("./gitinfo");
var gitlive_1 = require("./gitlive");
var i18n_1 = require("./i18n");
var project_1 = require("./project");
var retorno_1 = require("./retorno");
var volta_1 = require("./volta");
var tom_1 = require("./tom");
var work_1 = require("./work");
var look_1 = require("./look");
// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
var arquivarIds = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'arquivarIds' }, []);
var assunto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'assunto' }, '');
var confirma = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'confirma' }, false);
var git = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'git' }, null);
var gitAberto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'gitAberto' }, false);
var gitDetalhe = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'gitDetalhe' }, null);
var hojeAberto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'hojeAberto' }, false);
var links = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'links' }, { ok: false, titles: {}, links: {}, old: [] });
var painel = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'painel' }, false);
var peers = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'peers' }, []);
var projeto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'projeto' }, { root: '', hue: look_1.SCENE_HUE, tipo: 'projeto', hasConfig: false });
var volta = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'volta' }, { since: 0, turns: 0, files: 0, commits: 0, dismissed: false });
var P = 'skim-b-'; // prefixo das keys dos botões da band
var GROUPS = ['precisa', 'rodando', 'segundo-plano', 'pronta', 'sem-sinal', 'recente', 'hoje'];
var CELL = 7; // px de uma célula do Desktop, para converter bodyColumns e larguras de coluna
// Git da demonstração (/skim-it demo).
var DEMO_GIT_DETALHE = {
    gh: true,
    files: [{ status: 'M', path: 'hooks/band.tsx' }, { status: 'M', path: 'hooks/desenho.ts' }],
    branches: [{ name: 'main', when: 'há 5 minutos', current: true }, { name: 'band-v4', when: 'há 2 horas', current: false }, { name: 'cartao-ajustes', when: 'ontem', current: false }],
    prs: [
        { num: 14, title: 'Band v4: faixa, frota e aviso', state: 'OPEN', draft: false, ci: 'pass', branch: 'band-v4', url: '' },
        { num: 12, title: 'Cartão de ajustes no sistema novo', state: 'OPEN', draft: true, ci: 'pending', branch: 'cartao-ajustes', url: '' },
    ],
};
var DEMO_GIT = { repo: 'skim-it', branch: 'main', files: 2, add: 14, del: 3, ahead: 0, behind: 0, pr: { num: 14, state: 'OPEN', draft: false, ci: 'pass' } };
function titleOf(p, titles) {
    return p.topic || titles[p.host] || p.label || (0, i18n_1.tr)((0, i18n_1.getLang)(), 'band.nosubject');
}
function registerBand(on) {
    var _this = this;
    // Identidade: uma barra fina no tom da sessão à esquerda das suas mensagens (desktop e terminal).
    on('ui.render', { component: 'UserMessage' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var tone, inner, Box;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (((_b = (_a = e.props) === null || _a === void 0 ? void 0 : _a.origin) === null || _b === void 0 ? void 0 : _b.kind) !== 'composer')
                        return [2 /*return*/, next(e)];
                    return [4 /*yield*/, (0, tom_1.toneHex)($).catch(function () { return undefined; })];
                case 1:
                    tone = _c.sent();
                    return [4 /*yield*/, next(e)];
                case 2:
                    inner = _c.sent();
                    if (!tone)
                        return [2 /*return*/, inner];
                    Box = $.ui.resolve(e).Box;
                    return [2 /*return*/, (<Box flexDirection="row" columnGap={1}>
        <Box width={1} backgroundColor={tone}/>
        <Box flexGrow={1} flexShrink={1}>
          {inner}
        </Box>
      </Box>)];
            }
        });
    }); });
    on('ui.render', { component: 'AbovePrompt' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var lang, settings, el, Box, Text, Button, real, topic, _a, info, id, now, demo, realMe, all, meFile, label, proj, isSpace, CHIP, tone, dot, status_1, px, tier, hue, wait, group, waits, isOpen, _b, gitInfo, _c, fam, motherTitle, numOf, otherKids, sessionWord, myStatus, statusLabel, solo, minimal, tint, head, first, alert, others, items, fleet, alt, counts, _i, others_1, r, key, was, piece, plan, piece, changes, prLabel, gitOpen, gitLabel, gitEl, Link, detail, _d, ciColor, gitPanel, showPanelBtn, hasRow, fleetRow, back, card, showToday, asking, pending, sessionRow, sections, archiveAsk;
        var _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (e.props.hasSurvey)
                        return [2 /*return*/, next(e)];
                    lang = (0, i18n_1.getLang)();
                    return [4 /*yield*/, (0, card_1.cardBand)($, e)];
                case 1:
                    settings = _g.sent();
                    if (settings)
                        return [2 /*return*/, settings];
                    el = $.ui.resolve(e);
                    Box = el.Box, Text = el.Text, Button = el.Button;
                    return [4 /*yield*/, (0, claude_code_1.read)($, peers)];
                case 2:
                    real = (_g.sent());
                    _a = String;
                    return [4 /*yield*/, (0, claude_code_1.read)($, assunto)];
                case 3:
                    topic = _a.apply(void 0, [_g.sent()]);
                    return [4 /*yield*/, (0, claude_code_1.read)($, links)];
                case 4:
                    info = _g.sent();
                    id = (0, fleet_1.myId)();
                    return [4 /*yield*/, $.clock.now()
                        // /skim-it demo: a band desenha uma frota de exemplo (7 sessões, uma esperando, Git) no lugar da real.
                    ];
                case 5:
                    now = _g.sent();
                    return [4 /*yield*/, $.store.get('demo')];
                case 6:
                    demo = (_g.sent()) === true;
                    realMe = real.find(function (p) { return p.id === id; });
                    all = demo && realMe ? (0, fleetcore_1.demoPeers)(realMe, now) : real;
                    meFile = all.find(function (p) { return p.id === id; });
                    label = (meFile === null || meFile === void 0 ? void 0 : meFile.label) || (0, i18n_1.tr)(lang, 'label.session');
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 7:
                    proj = (_g.sent());
                    isSpace = proj.tipo === 'espaço';
                    CHIP = (_e = proj.accent) !== null && _e !== void 0 ? _e : (0, color_1.oklchFit)(0.62, 0.15, proj.hue);
                    tone = meFile ? (0, fleetcore_1.toneIndex)(all, meFile.root, id) : { index: 0, total: 1 };
                    if (e.surface === 'mobile') {
                        dot = (0, project_1.sessionToneHex)(proj.hue, tone.index, tone.total);
                        status_1 = meFile ? (0, fleetcore_1.statusWord)((0, fleetcore_1.sessionStatus)(meFile, now), lang) : (0, i18n_1.tr)(lang, 'sw.parada');
                        return [2 /*return*/, (<Box flexDirection="row" alignItems="center" columnGap={1}>
          <Box paddingX={1} backgroundColor={CHIP}>
            <Text color={(0, fleetcore_1.inkOn)(CHIP)} weight="semibold" wrap="truncate">{label}</Text>
          </Box>
          <Text color={dot}>●</Text>
          <Text dimColor wrap="truncate">{status_1}</Text>
        </Box>)];
                    }
                    px = Math.round((typeof e.props.bodyColumns === 'number' ? e.props.bodyColumns : 120) * CELL);
                    tier = (0, desenho_1.tierOf)(px);
                    hue = proj.hue;
                    wait = meFile ? (0, fleetcore_1.waitingCounter)(all, meFile, now) : { count: 0, childWaiting: false, child: undefined };
                    group = meFile ? (0, fleetcore_1.groupByProject)(all, meFile.root, now) : { mine: [], others: [], antigas: 0 };
                    waits = meFile && !isSpace ? (0, fleetcore_1.waitingMine)(all, meFile, now) : [];
                    _b = !isSpace;
                    if (!_b) return [3 /*break*/, 9];
                    return [4 /*yield*/, (0, claude_code_1.read)($, painel)];
                case 8:
                    _b = (_g.sent()) === true;
                    _g.label = 9;
                case 9:
                    isOpen = _b;
                    if (!demo) return [3 /*break*/, 10];
                    _c = DEMO_GIT;
                    return [3 /*break*/, 12];
                case 10: return [4 /*yield*/, (0, claude_code_1.read)($, git)];
                case 11:
                    _c = _g.sent();
                    _g.label = 12;
                case 12:
                    gitInfo = _c;
                    fam = meFile && !isSpace ? (0, fleetcore_1.family)(all, meFile, now) : { mother: null, children: [] };
                    motherTitle = isSpace ? '' : fam.mother ? titleOf(fam.mother.peer, info.titles) : (meFile === null || meFile === void 0 ? void 0 : meFile.parentHost) ? (_f = info.titles[meFile.parentHost]) !== null && _f !== void 0 ? _f : '' : '';
                    numOf = function (peerId) { return (meFile ? (0, fleetcore_1.toneIndex)(all, meFile.root, peerId).index : 0); };
                    otherKids = meFile ? fam.children.filter(function (c) { return c.peer.root !== meFile.root; }) : [];
                    sessionWord = (0, i18n_1.tr)(lang, 'band.sessionN', { n: '' }).trim();
                    myStatus = meFile ? (0, fleetcore_1.sessionStatus)(meFile, now) : 'recente';
                    statusLabel = (0, fleetcore_1.statusWord)(myStatus, lang);
                    solo = tone.total <= 1;
                    minimal = tier === 'minimal';
                    tint = (0, color_1.oklchFit)(0.62, 0.12, hue);
                    head = (<Box flexDirection="row" alignItems="center" columnGap="sm" borderStyle="round" borderColor={tint + '66'} backgroundColor={tint + '1f'} padding="xs">
        {(0, desenhar_1.draw)(el, (0, desenho_1.blockPiece)(label, hue, minimal ? 140 : 220), label)}
        {solo ? null : (<Box flexDirection="row" alignItems="center" columnGap="xs" flexShrink={0}>
            {(0, desenhar_1.draw)(el, (0, desenho_1.numberPiece)(tone.index, hue, 'f-strong'), (0, i18n_1.tr)(lang, 'band.sessionN', { n: tone.index + 1 }) + ' ' + (0, i18n_1.tr)(lang, 'band.of', { n: tone.total }))}
            {minimal ? null : <Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'band.of', { n: tone.total })}</Text>}
          </Box>)}
        {minimal ? null : (0, desenhar_1.draw)(el, (0, desenho_1.dividerPiece)(hue), '')}
        <Box flexGrow={1} flexShrink={1} minWidth={0}>
          {minimal ? null : <Text wrap="truncate">{topic || (0, i18n_1.tr)(lang, 'band.nosubject')}</Text>}
        </Box>
        {(0, desenhar_1.draw)(el, (0, desenho_1.pillPiece)({ status: myStatus, waitingWhat: meFile === null || meFile === void 0 ? void 0 : meFile.waitingWhat, statusLabel: statusLabel, minimal: minimal, waiting: wait.count }, hue), minimal && wait.count > 0 ? statusLabel + '. ' + (0, i18n_1.tr)(lang, 'band.waiting', { n: wait.count }) : statusLabel)}
      </Box>);
                    first = waits[0];
                    alert = first && tier !== 'minimal' ? (<Box flexDirection="row" alignItems="center" columnGap={1} borderStyle="round" borderColor="warning" backgroundColor="surface-3" paddingLeft={1}>
          {(0, desenhar_1.draw)(el, (0, desenho_1.amberIconPiece)((0, desenho_1.statusIcon)('precisa', first.peer.waitingWhat), hue), (0, i18n_1.tr)(lang, 'sw.precisa'))}
          <Text weight="semibold">{(0, i18n_1.tr)(lang, 'band.needsYou', { n: numOf(first.peer.id) + 1 })}</Text>
          <Box flexShrink={1}>
            <Text dimColor wrap="truncate">
              {(first.peer.waitingWhat ? (0, fleetcore_1.waitingText)(first.peer.waitingWhat, lang) : (0, i18n_1.tr)(lang, 'st.waits')) + ' · ' + titleOf(first.peer, info.titles)}
            </Text>
          </Box>
          {waits.length > 1 ? (0, desenhar_1.draw)(el, (0, desenho_1.countPill)('+' + (waits.length - 1), 's5', hue), (0, i18n_1.tr)(lang, 'band.waiting', { n: waits.length - 1 })) : null}
          <Box flexGrow={1}/>
          <Button key={P + 'abrir-alerta'} variant="secondary" label={(0, i18n_1.tr)(lang, 'band.openN', { n: numOf(first.peer.id) + 1 })} onPress={function () { }}/>
        </Box>) : null;
                    others = group.mine.filter(function (r) { return r.peer.id !== id; });
                    items = others.map(function (r) { return ({
                        idx: numOf(r.peer.id),
                        status: r.status,
                        waitingWhat: r.peer.waitingWhat,
                        title: titleOf(r.peer, info.titles),
                        detail: (0, fleetcore_1.statusWords)(r, now, lang),
                    }); });
                    fleet = null;
                    if (!isSpace && tier !== 'minimal' && items.length > 0) {
                        alt = (0, i18n_1.tr)(lang, 'band.fleetAlt', { list: items.map(function (i) { return "".concat(sessionWord, " ").concat(i.idx + 1, " ").concat(i.title, ": ").concat(i.detail); }).join('; ') });
                        if (tier === 'narrow') {
                            counts = new Map();
                            for (_i = 0, others_1 = others; _i < others_1.length; _i++) {
                                r = others_1[_i];
                                if (r.status === 'precisa')
                                    continue;
                                key = r.status === 'recente' || r.status === 'hoje' ? 'parada' : r.status;
                                was = counts.get(key);
                                if (was)
                                    was.count++;
                                else
                                    counts.set(key, { kind: (0, desenho_1.statusIcon)(r.status), count: 1, label: (0, fleetcore_1.statusWord)(r.status, lang) });
                            }
                            if (counts.size > 0) {
                                piece = (0, desenho_1.countsPiece)(__spreadArray([], counts.values(), true), hue);
                                fleet = (0, desenhar_1.draw)(el, piece, alt, true);
                            }
                        }
                        else {
                            plan = (0, desenho_1.planFleet)(items, px, tier);
                            piece = (0, desenho_1.fleetPiece)(plan.chips, plan.plus, hue, sessionWord);
                            fleet = (0, desenhar_1.draw)(el, piece, alt, true);
                        }
                    }
                    changes = gitInfo ? (0, gitinfo_1.changesText)(gitInfo, lang) : '';
                    prLabel = gitInfo ? (0, gitinfo_1.prText)(gitInfo, lang) : '';
                    return [4 /*yield*/, (0, claude_code_1.read)($, gitAberto)];
                case 13:
                    gitOpen = (_g.sent()) === true;
                    gitLabel = gitInfo ? [gitInfo.branch, changes.replace(/^· /, ''), prLabel].filter(Boolean).join(' · ') : '';
                    gitEl = gitInfo && gitInfo.branch && tier !== 'narrow' && !minimal ? (<Box flexDirection="row" alignItems="center" columnGap="xs" flexShrink={1} minWidth={0}>
          {(0, desenhar_1.draw)(el, (0, desenho_1.branchIconPiece)(hue), '')}
          <Button key={P + 'git'} plain label={gitLabel + (gitOpen ? '  ▴' : '  ▾')} onPress={function () { }}/>
        </Box>) : null;
                    Link = el.Link;
                    if (!demo) return [3 /*break*/, 14];
                    _d = DEMO_GIT_DETALHE;
                    return [3 /*break*/, 16];
                case 14: return [4 /*yield*/, (0, claude_code_1.read)($, gitDetalhe)];
                case 15:
                    _d = (_g.sent());
                    _g.label = 16;
                case 16:
                    detail = _d;
                    ciColor = function (ci) { return (ci === 'pass' ? 'success' : ci === 'fail' ? 'error' : ci === 'pending' ? 'warning' : undefined); };
                    gitPanel = gitOpen && gitInfo ? (<Box flexDirection="column" borderStyle="round" borderColor="subtle" backgroundColor="surface-2" paddingX="md" paddingY="sm" gap="sm">
          <Box flexDirection="row" alignItems="center" columnGap="sm">
            {(0, desenhar_1.draw)(el, (0, desenho_1.branchIconPiece)(hue), '')}
            <Text weight="semibold">{gitInfo.branch}</Text>
            {gitInfo.ahead || gitInfo.behind ? <Text size="footnote" dimColor>{'↑' + gitInfo.ahead + ' ↓' + gitInfo.behind}</Text> : null}
            {gitInfo.repo ? (<Box flexShrink={1} minWidth={0}>
                <Text size="footnote" dimColor wrap="truncate">{gitInfo.repo}</Text>
              </Box>) : null}
            <Box flexGrow={1}/>
            <Button key={P + 'git'} plain dimColor label={(0, i18n_1.tr)(lang, 'git.close')} onPress={function () { }}/>
          </Box>
          {!detail ? (<Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'git.loading')}</Text>) : (<Box flexDirection="column" gap="sm">
              <Box flexDirection="column">
                {(0, desenhar_1.draw)(el, (0, desenho_1.groupHeader)((0, i18n_1.tr)(lang, 'git.prsH'), detail.prs.length, hue), (0, i18n_1.tr)(lang, 'git.prsH') + ': ' + detail.prs.length)}
                {!detail.gh ? (<Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'git.noGh')}</Text>) : detail.prs.length === 0 ? (<Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'git.noPrs')}</Text>) : (detail.prs.map(function (pr) {
                                var _a;
                                return (<Box key={'pr-' + pr.num} flexDirection="row" alignItems="center" columnGap="md">
                      <Text size="footnote" weight="semibold">{'#' + pr.num}</Text>
                      <Box flexGrow={1} flexShrink={1} minWidth={0}>
                        <Text wrap="truncate">{pr.title}</Text>
                      </Box>
                      <Box flexShrink={1} minWidth={0}>
                        <Text size="footnote" dimColor wrap="truncate">{pr.branch + (((_a = detail.current) === null || _a === void 0 ? void 0 : _a.num) === pr.num ? ' · ' + (0, i18n_1.tr)(lang, 'git.current') : '')}</Text>
                      </Box>
                      <Text size="footnote" color={ciColor(pr.ci)} dimColor={pr.ci === ''}>{((0, gitinfo_1.ciMark)(pr.ci) || '·') + (pr.draft ? ' ' + (0, i18n_1.tr)(lang, 'git.draft') : '')}</Text>
                      {pr.url && Link ? <Link href={pr.url} label={(0, i18n_1.tr)(lang, 'git.openPr')}/> : null}
                    </Box>);
                            }))}
              </Box>
              <Box flexDirection="column">
                {(0, desenhar_1.draw)(el, (0, desenho_1.groupHeader)((0, i18n_1.tr)(lang, 'git.changesH'), detail.files.length, hue), (0, i18n_1.tr)(lang, 'git.changesH') + ': ' + detail.files.length)}
                {detail.files.length === 0 ? (<Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'git.clean')}</Text>) : (detail.files.slice(0, 8).map(function (f) { return (<Box key={'f-' + f.path} flexDirection="row" columnGap="md">
                      <Text size="footnote" mono dimColor>{f.status.padEnd(2, ' ')}</Text>
                      <Box flexShrink={1} minWidth={0}>
                        <Text size="footnote" wrap="truncate-start">{f.path}</Text>
                      </Box>
                    </Box>); }))}
                {detail.files.length > 8 ? <Text size="footnote" dimColor>{(0, i18n_1.tr)(lang, 'git.more', { n: detail.files.length - 8 })}</Text> : null}
              </Box>
              <Box flexDirection="column">
                {(0, desenhar_1.draw)(el, (0, desenho_1.groupHeader)((0, i18n_1.tr)(lang, 'git.branchesH'), detail.branches.length, hue), (0, i18n_1.tr)(lang, 'git.branchesH') + ': ' + detail.branches.length)}
                {detail.branches.map(function (b) { return (<Box key={'b-' + b.name} flexDirection="row" columnGap="md">
                    <Box flexShrink={1} minWidth={0}>
                      <Text size="footnote" weight={b.current ? 'semibold' : undefined} wrap="truncate">{b.name}</Text>
                    </Box>
                    <Box flexGrow={1}/>
                    <Text size="footnote" dimColor>{b.current ? (0, i18n_1.tr)(lang, 'git.current') + ' · ' + b.when : b.when}</Text>
                  </Box>); })}
              </Box>
            </Box>)}
        </Box>) : null;
                    showPanelBtn = others.length > 0 || isOpen;
                    hasRow = !!fleet || !!gitEl || otherKids.length > 0 || (!!motherTitle && tier === 'wide') || showPanelBtn;
                    fleetRow = isSpace ? (<Box flexDirection="row" alignItems="center" columnGap={2}>
        {wait.count > 0 ? <Text dimColor>{(0, i18n_1.tr)(lang, 'band.waiting', { n: wait.count })}</Text> : null}
        <Box flexGrow={1}/>
        {gitEl}
      </Box>) : (<Box flexDirection="row" alignItems="center" columnGap={2} display={hasRow ? 'flex' : 'none'}>
        {fleet}
        {motherTitle && tier === 'wide' ? <Text dimColor wrap="truncate">{(0, i18n_1.tr)(lang, 'band.from', { title: motherTitle })}</Text> : null}
        {/* Filhas desta sessão em outro projeto não estão na frota (ela é só deste projeto): uma linha curta cada. */}
        {tier === 'wide' || tier === 'medium'
                            ? otherKids.slice(0, 2).map(function (c) { return (<Text key={'kid-' + c.peer.id} color={c.status === 'precisa' ? 'warning' : undefined} dimColor={c.status !== 'precisa'} wrap="truncate">
                {'↳ ' + titleOf(c.peer, info.titles) + ' · ' + (0, fleetcore_1.statusWord)(c.status, lang)}
              </Text>); })
                            : null}
        <Box flexGrow={1}/>
        {gitEl}
        {showPanelBtn ? <Button key={P + 'painel'} variant={isOpen ? 'primary' : 'secondary'} plain={tier === 'minimal' ? true : undefined} dimColor={tier === 'minimal' ? true : undefined} label={(0, i18n_1.tr)(lang, 'band.panelBtn')} onPress={function () { }}/> : null}
      </Box>);
                    return [4 /*yield*/, (0, claude_code_1.read)($, volta)];
                case 17:
                    back = (_g.sent());
                    card = (0, retorno_1.showReturn)(back, now) ? (<Box flexDirection="row" alignItems="center" columnGap={1}>
        <Box flexShrink={1}>
          <Text dimColor wrap="truncate">{(0, retorno_1.returnLine)(back, now, lang)}</Text>
        </Box>
        <Button key={P + 'volta-fim'} plain dimColor label={(0, i18n_1.tr)(lang, 'band.dismiss')} onPress={function () { }}/>
      </Box>) : null;
                    if (!isOpen) {
                        return [2 /*return*/, (<Box flexDirection="column" rowGap={1}>
          {head}
          {alert}
          {fleetRow}
          {gitPanel}
          {card}
        </Box>)];
                    }
                    return [4 /*yield*/, (0, claude_code_1.read)($, hojeAberto)];
                case 18:
                    showToday = (_g.sent()) === true;
                    return [4 /*yield*/, (0, claude_code_1.read)($, confirma)];
                case 19:
                    asking = (_g.sent()) === true;
                    return [4 /*yield*/, (0, claude_code_1.read)($, arquivarIds)];
                case 20:
                    pending = (_g.sent()).length;
                    sessionRow = function (r) {
                        var isMe = r.peer.id === id;
                        return (<Box key={'row-' + r.peer.id} flexDirection="row" alignItems="center" columnGap="md">
          {(0, desenhar_1.draw)(el, (0, desenho_1.numberPiece)(numOf(r.peer.id), hue), (0, i18n_1.tr)(lang, 'band.sessionN', { n: numOf(r.peer.id) + 1 }))}
          <Box flexGrow={1} flexShrink={1}>
            <Text wrap="truncate">{titleOf(r.peer, info.titles)}</Text>
          </Box>
          <Box width={Math.round(220 / CELL)} flexShrink={0} flexDirection="row" alignItems="center" columnGap="sm">
            {(0, desenhar_1.draw)(el, (0, desenho_1.statusIconPiece)(r.status, r.peer.waitingWhat, hue), (0, fleetcore_1.statusWord)(r.status, lang))}
            <Box flexShrink={1}>
              <Text dimColor wrap="truncate">{(0, fleetcore_1.statusWords)(r, now, lang)}</Text>
            </Box>
          </Box>
          <Box width={Math.round(52 / CELL)} flexShrink={0} justifyContent="flex-end">
            <Text dimColor wrap="truncate">{(0, fleetcore_1.ago)(now - r.peer.lastEventAt)}</Text>
          </Box>
          <Box width={Math.round(84 / CELL)} flexShrink={0}>
            {isMe ? (<Text dimColor>{(0, i18n_1.tr)(lang, 'band.thisWindow')}</Text>) : (
                            // Sempre à vista (apagado, acende sob o ponteiro): só no hover a ação some se a revelação falhar.
                            <Button key={P + 'abrir-' + r.peer.id} plain dimColor label={(0, i18n_1.tr)(lang, 'band.openCap')} onPress={function () { }}/>)}
          </Box>
        </Box>);
                    };
                    sections = GROUPS.map(function (status) {
                        var rows = group.mine.filter(function (r) { return r.status === status; });
                        if (rows.length === 0)
                            return null;
                        if (status === 'hoje' && !showToday) {
                            return <Button key={P + 'hoje'} plain dimColor label={(0, i18n_1.tr)(lang, rows.length === 1 ? 'band.todayOne' : 'band.todayMany', { n: rows.length })} onPress={function () { }}/>;
                        }
                        var title = (0, i18n_1.tr)(lang, ('band.g.' + status));
                        return (<Box key={'g-' + status} flexDirection="column" rowGap={0}>
          {(0, desenhar_1.draw)(el, (0, desenho_1.groupHeader)(title, rows.length, hue), title + ': ' + rows.length)}
          {rows.map(sessionRow)}
        </Box>);
                    });
                    archiveAsk = asking ? (<Box flexDirection="row" alignItems="center" columnGap={1}>
        <Text color="warning" wrap="truncate">{(0, i18n_1.tr)(lang, 'band.archiveAsk', { count: (0, i18n_1.cnt)(lang, pending, 'band.session') })}</Text>
        <Button key={P + 'arquivar-sim'} plain label={(0, i18n_1.tr)(lang, 'band.archiveYes')} onPress={function () { }}/>
        <Button key={P + 'arquivar-nao'} plain dimColor label={(0, i18n_1.tr)(lang, 'band.archiveNo')} onPress={function () { }}/>
      </Box>) : null;
                    return [2 /*return*/, (<Box flexDirection="column" rowGap={1}>
        {head}
        {alert}
        {fleetRow}
        {gitPanel}
        {card}
        {/* surface-2 e surface-3 são chaves do tema do Desktop: valem no claro e no escuro sem o mod saber o modo. */}
        <Box flexDirection="column" borderStyle="round" borderColor="subtle" backgroundColor="surface-2" paddingX="md" paddingY="sm" gap="sm">
          <Box flexDirection="row" alignItems="center" columnGap="sm">
            <Text weight="semibold">{(0, i18n_1.tr)(lang, 'band.sessionsOf', { label: label })}</Text>
            {(0, desenhar_1.draw)(el, (0, desenho_1.countPill)(String(group.mine.length), 's4', hue), String(group.mine.length))}
            <Box flexGrow={1}/>
            {info.old.length === 0 || asking ? null : <Button key={P + 'arquivar'} plain dimColor label={(0, i18n_1.tr)(lang, 'band.archiveBtn', { n: info.old.length })} onPress={function () { }}/>}
          </Box>
          {archiveAsk}
          {sections}
          {group.antigas > 0 ? <Text dimColor>{(0, i18n_1.tr)(lang, group.antigas === 1 ? 'band.old' : 'band.olds', { n: group.antigas })}</Text> : null}
          {group.others.length > 0 ? <Text dimColor>{(0, i18n_1.tr)(lang, 'band.others', { n: group.others.length })}</Text> : null}
        </Box>
      </Box>)];
            }
        });
    }); });
    // Os cliques: a função do botão some num redesenho, então tudo passa por aqui, pela key.
    // É o único ui.press do mod: também atende o clique da linha de trabalho (work.tsx).
    on('ui.press', function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var key, what_1, open_1, all, me, first, _a, _b, _c, peer, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0: return [4 /*yield*/, (0, work_1.workPress)($, e)];
                case 1:
                    if (_e.sent())
                        return [2 /*return*/, { element: e.element }];
                    return [4 /*yield*/, (0, card_1.cardPress)($, e)];
                case 2:
                    if (_e.sent())
                        return [2 /*return*/, { element: e.element }];
                    key = String(e.element);
                    if (!key.startsWith(P))
                        return [2 /*return*/, next(e)];
                    _e.label = 3;
                case 3:
                    _e.trys.push([3, 29, , 30]);
                    what_1 = key.slice(P.length);
                    if (!(what_1 === 'painel' || what_1 === 'esperando')) return [3 /*break*/, 5];
                    return [4 /*yield*/, (0, fleet_1.togglePanel)($)];
                case 4:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 5:
                    if (!(what_1 === 'volta-fim')) return [3 /*break*/, 7];
                    return [4 /*yield*/, (0, volta_1.voltaDismiss)($)];
                case 6:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 7:
                    if (!(what_1 === 'hoje')) return [3 /*break*/, 9];
                    return [4 /*yield*/, (0, claude_code_1.update)($, hojeAberto, function (v) { return !v; })];
                case 8:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 9:
                    if (!(what_1 === 'git')) return [3 /*break*/, 12];
                    return [4 /*yield*/, (0, claude_code_1.read)($, gitAberto)];
                case 10:
                    open_1 = (_e.sent()) !== true;
                    return [4 /*yield*/, (0, claude_code_1.update)($, gitAberto, function () { return open_1; })];
                case 11:
                    _e.sent();
                    if (open_1)
                        void (0, gitlive_1.loadGitDetail)($);
                    return [3 /*break*/, 28];
                case 12:
                    if (!(what_1 === 'arquivar')) return [3 /*break*/, 14];
                    return [4 /*yield*/, (0, fleet_1.askArchive)($)];
                case 13:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 14:
                    if (!(what_1 === 'arquivar-nao')) return [3 /*break*/, 16];
                    return [4 /*yield*/, (0, fleet_1.clearArchive)($)];
                case 15:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 16:
                    if (!(what_1 === 'arquivar-sim')) return [3 /*break*/, 18];
                    return [4 /*yield*/, (0, fleet_1.confirmArchive)($)];
                case 17:
                    _e.sent();
                    return [3 /*break*/, 28];
                case 18:
                    if (!(what_1 === 'abrir-alerta')) return [3 /*break*/, 25];
                    return [4 /*yield*/, (0, claude_code_1.read)($, peers)];
                case 19:
                    all = (_e.sent());
                    me = all.find(function (p) { return p.id === (0, fleet_1.myId)(); });
                    if (!me) return [3 /*break*/, 21];
                    _b = fleetcore_1.waitingMine;
                    _c = [all, me];
                    return [4 /*yield*/, $.clock.now()];
                case 20:
                    _a = _b.apply(void 0, _c.concat([_e.sent()]))[0];
                    return [3 /*break*/, 22];
                case 21:
                    _a = undefined;
                    _e.label = 22;
                case 22:
                    first = _a;
                    if (!first) return [3 /*break*/, 24];
                    return [4 /*yield*/, (0, fleet_1.openSession)($, first.peer.host)];
                case 23:
                    _e.sent();
                    _e.label = 24;
                case 24: return [3 /*break*/, 28];
                case 25:
                    if (!what_1.startsWith('abrir-')) return [3 /*break*/, 28];
                    return [4 /*yield*/, (0, claude_code_1.read)($, peers)];
                case 26:
                    peer = (_e.sent()).find(function (p) { return p.id === what_1.slice('abrir-'.length); });
                    if (!peer) return [3 /*break*/, 28];
                    return [4 /*yield*/, (0, fleet_1.openSession)($, peer.host)];
                case 27:
                    _e.sent();
                    _e.label = 28;
                case 28: return [3 /*break*/, 30];
                case 29:
                    _d = _e.sent();
                    return [3 /*break*/, 30];
                case 30:
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, { element: e.element }];
            }
        });
    }); });
}
