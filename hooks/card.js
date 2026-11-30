"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.openCard = openCard;
exports.noteSummary = noteSummary;
exports.cardBand = cardBand;
exports.registerCard = registerCard;
exports.cardPress = cardPress;
// Cartão de ajustes (v0.5; visual v4 de 2026-11-15, as mesmas medidas e regras de cor da band): /skim-it
// sozinho, /skim-it ajustes e qualquer palavra desconhecida o abrem, como o /custom-theme do plugin oficial.
// O Desktop o desenha numa linha colocada ($.ui.place, hook de Placed); onde ninguém desenha linhas
// colocadas ele cai na band acima do prompt (cardBand, chamado pelo hook de AbovePrompt do band.tsx).
// Os cliques passam por cardPress, chamado pelo único ui.press do mod.
var claude_code_1 = require("claude-code");
var desenho_1 = require("./desenho");
var desenhar_1 = require("./desenhar");
var ajustes_1 = require("./ajustes");
var fleet_1 = require("./fleet");
var i18n_1 = require("./i18n");
var look_1 = require("./look");
var project_1 = require("./project");
var braille_1 = require("./braille");
var work_1 = require("./work");
var worklog_1 = require("./worklog");
// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
var cartao = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'cartao' }, { inBand: false, away: false, note: '' });
var painel = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'painel' }, false);
var peers = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'peers' }, []);
var projeto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'projeto' }, { root: '', hue: look_1.SCENE_HUE, tipo: 'projeto', hasConfig: false });
var tipografia = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'tipografia' }, false);
var CARD = 'skim-it-ajustes';
var K = 'skim-c-'; // prefixo das keys dos botões do cartão
/** Abre o cartão: colocado onde o Desktop desenha linhas colocadas, senão na band. */
function openCard($) {
    return __awaiter(this, void 0, void 0, function () {
        var placed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.ui.place({ id: CARD })];
                case 1:
                    placed = _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, cartao, function (was) { return (__assign(__assign({}, was), { inBand: !placed.isPlaced, away: false })); })];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// Controle segmentado (shadcn Tabs): as opções lado a lado. Só um Button nativo recebe o clique e o
// Desktop desenha o `label`, nunca os filhos nem o raio. A trilha virou só botões: numa Box com borda ela
// saía uma moldura pesada e o fundo surface-3 não pintou (visto em 2026-11-15). A escolhida é o botão
// primário; as outras, botões sem moldura e apagados.
function segmented(Button, Box, items) {
    return (<Box flexDirection="row" alignItems="center" gap="xs">
      {items.map(function (_a) {
            var key = _a[0], label = _a[1], isOn = _a[2];
            return isOn ? (<Button key={K + key} label={label} variant="primary" onPress={function () { }}/>) : (<Button key={K + key} label={label} plain dimColor onPress={function () { }}/>);
        })}
    </Box>);
}
// A resposta do importar traz a proposta inteira (JSON); no cartão vale só o que se lê: as frases, sem o
// corpo do arquivo, no máximo três (visto em 2026-11-15: o JSON cru tomava o grupo).
function noteSummary(note) {
    var lines = note.split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && !/^[{}\[\]"]/.test(l); });
    return lines.slice(0, 3).join(' ');
}
// Linha de ajuste como numa página de configurações: nome (13/500) e descrição (12, secundária) à
// esquerda, controle à direita; em janela estreita (menos de 520 px) o controle desce para baixo do nome.
function settingRow(el, key, label, help, control, narrow) {
    var Box = el.Box, Text = el.Text;
    return (<Box key={key} flexDirection={narrow ? 'column' : 'row'} justifyContent="space-between" alignItems={narrow ? 'flex-start' : 'center'} columnGap="lg" rowGap="xs" paddingX="sm" paddingY="xs">
      <Box flexDirection="column" flexGrow={1} flexShrink={1}>
        <Text weight="medium">{label}</Text>
        <Text size="footnote" dimColor>
          {help}
        </Text>
      </Box>
      <Box flexDirection="row" flexShrink={0} alignItems="center" gap="xs">
        {control}
      </Box>
    </Box>);
}
// Seção: rótulo pequeno em caixa alta (11/600) e um grupo com borda fina; as linhas se separam por uma
// divisória de 1 px (SVG, na cor de borda dos dois modos), de largura estimada pela janela.
function section(el, key, title, rows, ruleW, hue) {
    var Box = el.Box, Text = el.Text;
    var parts = [];
    rows.forEach(function (row, i) {
        if (i > 0)
            parts.push(<Box key={key + '-d' + i}>{(0, desenhar_1.draw)(el, (0, desenho_1.rulePiece)(ruleW, hue), '-')}</Box>);
        parts.push(row);
    });
    return (<Box key={key} flexDirection="column" gap="xs">
      <Text size="caption" weight="semibold" dimColor>
        {title}
      </Text>
      <Box flexDirection="column" borderStyle="round" borderColor="subtle">
        {parts}
      </Box>
    </Box>);
}
function cardView($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var lang, el, Box, Text, Button, px, narrow, ruleW, lookOn, follows, arte, _a, typoOn, density, panelOpen, proj, ownRaw, _b, own, me, name, note, chosen, autoName, _c, word, seg, sec, row;
        var _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    el = $.ui.resolve(e);
                    Box = el.Box, Text = el.Text, Button = el.Button;
                    px = Math.round((typeof ((_d = e.props) === null || _d === void 0 ? void 0 : _d.bodyColumns) === 'number' ? e.props.bodyColumns : 120) * 7);
                    narrow = px < 520;
                    ruleW = Math.max(40, px - 2 * 16 - 2) // a janela menos o padding do cartão e as bordas
                    ;
                    return [4 /*yield*/, $.store.get('look')];
                case 1:
                    lookOn = (_g.sent()) !== false;
                    return [4 /*yield*/, $.store.get('fundoSegue')];
                case 2:
                    follows = (_g.sent()) !== false;
                    _a = braille_1.parseArte;
                    return [4 /*yield*/, $.store.get('fundoArte')];
                case 3:
                    arte = (_e = _a.apply(void 0, [_g.sent()])) !== null && _e !== void 0 ? _e : 'nenhuma';
                    return [4 /*yield*/, (0, claude_code_1.read)($, tipografia)];
                case 4:
                    typoOn = (_g.sent()) === true;
                    return [4 /*yield*/, (0, work_1.getDensity)($)];
                case 5:
                    density = _g.sent();
                    return [4 /*yield*/, (0, claude_code_1.read)($, painel)];
                case 6:
                    panelOpen = (_g.sent()) === true;
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 7:
                    proj = (_g.sent());
                    if (!proj.root) return [3 /*break*/, 9];
                    return [4 /*yield*/, $.store.get((0, project_1.colorKey)(proj.root))];
                case 8:
                    _b = _g.sent();
                    return [3 /*break*/, 10];
                case 9:
                    _b = undefined;
                    _g.label = 10;
                case 10:
                    ownRaw = _b;
                    own = typeof ownRaw === 'number' ? Math.round(ownRaw) : undefined;
                    return [4 /*yield*/, (0, claude_code_1.read)($, peers)];
                case 11:
                    me = (_g.sent()).find(function (p) { return p.id === (0, fleet_1.myId)(); });
                    name = (me === null || me === void 0 ? void 0 : me.label) || ((_f = proj.root.split('/').filter(Boolean).pop()) !== null && _f !== void 0 ? _f : '') || (0, i18n_1.tr)(lang, 'label.session');
                    return [4 /*yield*/, (0, claude_code_1.read)($, cartao)];
                case 12:
                    note = (_g.sent()).note;
                    return [4 /*yield*/, (0, ajustes_1.storedLang)($)];
                case 13:
                    chosen = _g.sent();
                    _c = i18n_1.LANG_NAME;
                    return [4 /*yield*/, (0, ajustes_1.autoLang)($)];
                case 14:
                    autoName = _c[_g.sent()];
                    word = function (d) { return (0, i18n_1.tr)(lang, ('d.' + d)).replace(/^./, function (c) { return c.toUpperCase(); }); };
                    seg = function (items) { return segmented(Button, Box, items); };
                    sec = function (key, title, rows) { return section(el, key, title, rows, ruleW, proj.hue); };
                    row = function (key, label, help, control) { return settingRow(el, key, label, help, control, narrow); };
                    // Cartão: raio 10, borda de 1 px, padding 16 e espaço 18. Fundo surface-2: chave do tema do Desktop, vale nos dois modos.
                    return [2 /*return*/, (<Box flexDirection="column" borderStyle="round" borderColor="subtle" backgroundColor="surface-2" paddingX="md" paddingY="md" gap="lg">
      <Box flexDirection="row" justifyContent="space-between" alignItems="flex-start" columnGap="md">
        <Box flexDirection="column" flexShrink={1}>
          <Text size="title" weight="semibold">
            {(0, i18n_1.tr)(lang, 'card.title')}
          </Text>
          <Text size="footnote" dimColor>
            {(0, i18n_1.tr)(lang, 'card.subtitle')}
          </Text>
        </Box>
        <Button key={K + 'fechar'} label={(0, i18n_1.tr)(lang, 'card.close')} role="dismiss" plain dimColor autoFocus onPress={function () { }}/>
      </Box>

      {sec('s-look', (0, i18n_1.tr)(lang, 'card.secLook'), [
                                row('r-look', (0, i18n_1.tr)(lang, 'card.look'), (0, i18n_1.tr)(lang, 'card.lookHelp'), seg([['look-on', (0, i18n_1.tr)(lang, 'card.on'), lookOn], ['look-off', (0, i18n_1.tr)(lang, 'card.off'), !lookOn]])),
                                row('r-fundo', (0, i18n_1.tr)(lang, 'card.follow'), (0, i18n_1.tr)(lang, 'card.followHelp'), seg([['fundo-on', (0, i18n_1.tr)(lang, 'card.yes'), follows], ['fundo-off', (0, i18n_1.tr)(lang, 'card.no'), !follows]])),
                                row('r-arte', (0, i18n_1.tr)(lang, 'card.art'), (0, i18n_1.tr)(lang, 'card.artHelp'), seg(['nebulosa', 'correntes', 'nenhuma'].map(function (a) { return ['arte-' + a, (0, i18n_1.tr)(lang, ('arte.' + a)), arte === a]; }))),
                                row('r-tip', (0, i18n_1.tr)(lang, 'card.typo'), (0, i18n_1.tr)(lang, 'card.typoHelp'), seg([['tip-on', (0, i18n_1.tr)(lang, 'card.typoOn'), typoOn], ['tip-off', (0, i18n_1.tr)(lang, 'card.typoOff'), !typoOn]])),
                            ])}

      {sec('s-read', (0, i18n_1.tr)(lang, 'card.secRead'), [
                                // Só a descrição da densidade escolhida: a frase das três juntas não se lia.
                                row('r-dens', (0, i18n_1.tr)(lang, 'card.density'), (0, i18n_1.tr)(lang, ('card.dens.' + density)), seg(worklog_1.DENSITIES.map(function (d) { return ['dens-' + d, word(d), density === d]; }))),
                            ])}

      {sec('s-proj', (0, i18n_1.tr)(lang, 'card.secProject'), __spreadArray(__spreadArray([
                                row('r-cor', (0, i18n_1.tr)(lang, 'card.color'), (0, i18n_1.tr)(lang, own !== undefined ? 'card.colorOwn' : proj.hasConfig ? 'card.colorFile' : 'card.colorAuto'), <Box key="chip">{(0, desenhar_1.draw)(el, (0, desenho_1.blockPiece)(name, proj.hue, 180), name)}</Box>),
                                // Um botão por cor, com o nome (o Desktop só desenha o texto do botão, então o nome é o que se lê e se ouve); a escolhida
                                // é o botão cheio. A janela em volta muda na hora, que é a amostra. Qualquer outra cor: /skim-it cor #rrggbb.
                                <Box key="r-cores" flexDirection="column" rowGap="xs" paddingX="sm" paddingY="xs">
          <Box flexDirection="column">
            <Text weight="medium">{(0, i18n_1.tr)(lang, 'card.colorPick')}</Text>
            <Text size="footnote" dimColor>
              {(0, i18n_1.tr)(lang, 'card.colorPickHelp')}
            </Text>
          </Box>
          <Box flexDirection="row" flexWrap="wrap" gap="xs">
            {/* Nunca chame a variável de h: o JSX compilado chama h(...) e ela o esconde ("h is not a function"). */}
            {__spreadArray(__spreadArray([], project_1.COLOR_CHOICES, true), ['auto'], false).map(function (choice) {
                                        var on = choice === 'auto' ? own === undefined : own === choice;
                                        var label = (0, i18n_1.tr)(lang, ('cor.' + choice));
                                        return on ? (<Button key={K + 'cor-' + choice} label={label} variant="primary" onPress={function () { }}/>) : (<Button key={K + 'cor-' + choice} label={label} variant="secondary" onPress={function () { }}/>);
                                    })}
          </Box>
        </Box>,
                                row('r-marca', (0, i18n_1.tr)(lang, 'card.brand'), (0, i18n_1.tr)(lang, 'card.brandHelp'), __spreadArray([
                                    <Button key={K + 'cor-propor'} label={(0, i18n_1.tr)(lang, 'card.propose')} variant="secondary" onPress={function () { }}/>,
                                    <Button key={K + 'cor-aprovar'} label={(0, i18n_1.tr)(lang, 'card.approve')} variant="secondary" onPress={function () { }}/>
                                ], (proj.hasConfig ? [<Button key={K + 'cor-substituir'} label={(0, i18n_1.tr)(lang, 'card.replace')} variant="secondary" dimColor onPress={function () { }}/>] : []), true))
                            ], (note
                                ? [
                                    <Box key="nota" paddingX="sm" paddingY="xs">
                <Text size="footnote" dimColor>
                  {noteSummary(note)}
                </Text>
              </Box>,
                                ]
                                : []), true), [
                                row('r-painel', (0, i18n_1.tr)(lang, 'card.sessions'), (0, i18n_1.tr)(lang, 'card.sessionsHelp'), seg([['painel-on', (0, i18n_1.tr)(lang, 'card.show'), panelOpen], ['painel-off', (0, i18n_1.tr)(lang, 'card.hide'), !panelOpen]])),
                            ], false))}

      {sec('s-geral', (0, i18n_1.tr)(lang, 'card.secGeneral'), [
                                row('r-lang', (0, i18n_1.tr)(lang, 'card.lang'), (0, i18n_1.tr)(lang, 'card.langHelp', { name: autoName }), seg([
                                    ['lang-auto', (0, i18n_1.tr)(lang, 'card.auto'), chosen === 'auto'],
                                    ['lang-pt', i18n_1.LANG_NAME.pt, chosen === 'pt'],
                                    ['lang-en', i18n_1.LANG_NAME.en, chosen === 'en'],
                                ])),
                            ])}

      <Box flexDirection="row" alignItems="center" flexWrap="wrap" columnGap="sm">
        <Text size="footnote" dimColor>
          {(0, i18n_1.tr)(lang, 'card.foot')}
        </Text>
        {/* Sem caixa: a moldura redonda do Desktop pesava mais que o próprio comando. */}
        <Text size="footnote" mono>
          {(0, i18n_1.tr)(lang, 'card.footEx')}
        </Text>
        <Text size="footnote" dimColor>
          {(0, i18n_1.tr)(lang, 'card.footHelp')}
        </Text>
      </Box>
    </Box>)];
            }
        });
    });
}
/** O cartão para a band, quando ele está aberto e o Desktop não o desenha no lugar; senão null. */
function cardBand($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var state;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, cartao)];
                case 1:
                    state = (_a.sent());
                    if (state.inBand !== true || state.away === true)
                        return [2 /*return*/, null];
                    return [2 /*return*/, cardView($, e)];
            }
        });
    });
}
function registerCard(on) {
    var _this = this;
    // A linha colocada: o cartão, ou nada depois de Fechar (um hook que passa desenha uma linha vazia).
    on('ui.render', { component: 'Placed' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (e.props.plugin !== 'skim-it' || e.props.id !== CARD)
                        return [2 /*return*/, next(e)];
                    return [4 /*yield*/, (0, claude_code_1.read)($, cartao)];
                case 1:
                    if ((_a.sent()).away === true)
                        return [2 /*return*/, next(e)];
                    return [2 /*return*/, cardView($, e)];
            }
        });
    }); });
}
/** Clique num botão do cartão (key 'skim-c-...'): faz o mesmo que o comando. true quando o clique era dele. */
function cardPress($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var key, what, proj0, isOpen, text_1, arg, text_2, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    key = String(e.element);
                    if (!key.startsWith(K))
                        return [2 /*return*/, false];
                    what = key.slice(K.length);
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 1:
                    proj0 = (_a.sent());
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 27, , 28]);
                    if (!(what === 'fechar')) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, claude_code_1.update)($, cartao, function (was) { return (__assign(__assign({}, was), { inBand: false, away: true })); })];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 4:
                    if (!(what === 'look-on' || what === 'look-off')) return [3 /*break*/, 6];
                    return [4 /*yield*/, (0, ajustes_1.setLook)($, what === 'look-on')];
                case 5:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 6:
                    if (!(what === 'fundo-on' || what === 'fundo-off')) return [3 /*break*/, 8];
                    return [4 /*yield*/, (0, ajustes_1.setFundoSegue)($, what === 'fundo-on')];
                case 7:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 8:
                    if (!(what === 'arte-nebulosa' || what === 'arte-correntes' || what === 'arte-nenhuma')) return [3 /*break*/, 10];
                    return [4 /*yield*/, (0, ajustes_1.setArte)($, what.slice(5))];
                case 9:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 10:
                    if (!(what === 'tip-on' || what === 'tip-off')) return [3 /*break*/, 12];
                    return [4 /*yield*/, (0, ajustes_1.setTipografia)($, what === 'tip-on')];
                case 11:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 12:
                    if (!(what.startsWith('dens-') && worklog_1.DENSITIES.includes(what.slice(5)))) return [3 /*break*/, 14];
                    return [4 /*yield*/, (0, ajustes_1.setDensidade)($, what.slice(5))];
                case 13:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 14:
                    if (!(what === 'painel' || what === 'painel-on' || what === 'painel-off')) return [3 /*break*/, 18];
                    return [4 /*yield*/, (0, claude_code_1.read)($, painel)];
                case 15:
                    isOpen = (_a.sent()) === true;
                    if (!(what === 'painel' || isOpen !== (what === 'painel-on'))) return [3 /*break*/, 17];
                    return [4 /*yield*/, (0, ajustes_1.alternarPainel)($)];
                case 16:
                    _a.sent();
                    _a.label = 17;
                case 17: return [3 /*break*/, 26];
                case 18:
                    if (!(what === 'cor-propor' || what === 'cor-aprovar' || what === 'cor-substituir')) return [3 /*break*/, 21];
                    return [4 /*yield*/, (0, ajustes_1.runImportar)($, what === 'cor-propor' ? 'propor' : what === 'cor-aprovar' ? 'aprovar' : 'aprovar!')];
                case 19:
                    text_1 = _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, cartao, function (was) { return (__assign(__assign({}, was), { note: text_1 })); })];
                case 20:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 21:
                    if (!(/^cor-(auto|\d+)$/.test(what) && proj0.root)) return [3 /*break*/, 24];
                    arg = what.slice(4);
                    return [4 /*yield*/, (0, ajustes_1.applyCor)($, proj0.root, arg === 'auto' ? null : Number(arg), (0, i18n_1.tr)((0, i18n_1.getLang)(), ('cor.' + arg)))];
                case 22:
                    text_2 = _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, cartao, function (was) { return (__assign(__assign({}, was), { note: text_2 })); })];
                case 23:
                    _a.sent();
                    return [3 /*break*/, 26];
                case 24:
                    if (!(what === 'lang-auto' || what === 'lang-pt' || what === 'lang-en')) return [3 /*break*/, 26];
                    return [4 /*yield*/, (0, ajustes_1.setIdioma)($, what.slice(5))];
                case 25:
                    _a.sent();
                    _a.label = 26;
                case 26: return [3 /*break*/, 28];
                case 27:
                    error_1 = _a.sent();
                    $.ui.toast(String(error_1).slice(0, 160));
                    return [3 /*break*/, 28];
                case 28:
                    // A escolha marcada no cartão só muda com um redesenho.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, true];
            }
        });
    });
}
