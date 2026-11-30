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
exports.editedNow = void 0;
exports.getDensity = getDensity;
exports.setDensity = setDensity;
exports.loadDensity = loadDensity;
exports.workAgentDone = workAgentDone;
exports.workTurnStart = workTurnStart;
exports.workStep = workStep;
exports.workToolDone = workToolDone;
exports.workTurnComplete = workTurnComplete;
exports.workPress = workPress;
exports.registerWork = registerWork;
// Linha de trabalho (v0.2): o trabalho de um turno terminado (narração entre ferramentas, inclusive o
// resumo que o Desktop mostra no lugar dela, e as ferramentas) recolhe numa linha
// "▸ Trabalhou 7m 57s · 54 passos · 3 arquivos · 1 falha"; aberta, mostra uma lista desenhada pelo
// mod (as linhas nativas ficam escondidas, porque o Desktop as guarda num "Executou N comandos"
// recolhido). Ao vivo, o spinner ganha tempo e passo. Densidade: compacto (padrão), equilibrado
// (narração apagada à vista e cada grupo de ferramentas numa linha), detalhado (como o app desenha).
// O Desktop não diz a que turno uma linha pertence: a ligação é pelo id da mensagem e pelo
// tool_use_id enquanto o turno roda, e pelo texto de cada passo. Em dúvida, mostra.
var claude_code_1 = require("claude-code");
var cache_1 = require("./cache");
var worklog_1 = require("./worklog");
var fleet_1 = require("./fleet");
var i18n_1 = require("./i18n");
var tom_1 = require("./tom");
var tipografia_1 = require("./tipografia");
var volta_1 = require("./volta");
// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
var turnoVivo = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'turnoVivo' }, false);
// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
var turns = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'turns' }, {});
var open = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'open' }, []);
var density = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'densidade' }, 'compacto');
var BUTTON = 'skim-turno-';
var live = null;
var lastFiles = 0; // arquivos editados no último turno terminado
var rendered = new Set(); // ids de blocos já desenhados; com teto
var ticker = null;
var RENDERED_MAX = 300;
// Chamadas que o app junta numa linha de contagem (ToolGroup): quem recolhe é o grupo inteiro. Escondida
// sozinha dentro do grupo aberto no Desktop, cada chamada virava uma linha vazia com borda (visto em 2026-11-15).
var grouped = new Set();
var GROUPED_MAX = 600;
/** Desenho de quem chamou quando a linha não é de um turno recolhido (a tipografia, ou o app). */
/** Arquivos editados no turno em andamento ou, passado o fim dele, no último turno. */
var editedNow = function () { return (live ? live.files.size : lastFiles); };
exports.editedNow = editedNow;
function getDensity($) {
    return __awaiter(this, void 0, void 0, function () {
        var d;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, density)];
                case 1:
                    d = (_a.sent());
                    return [2 /*return*/, worklog_1.DENSITIES.includes(d) ? d : 'compacto'];
            }
        });
    });
}
function setDensity($, d) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set('densidade', d)];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, density, function () { return d; })];
                case 2:
                    _a.sent();
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/];
            }
        });
    });
}
function loadDensity($) {
    return __awaiter(this, void 0, void 0, function () {
        var saved, d;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.get('densidade')];
                case 1:
                    saved = (_a.sent());
                    d = saved && worklog_1.DENSITIES.includes(saved) ? saved : 'compacto';
                    return [4 /*yield*/, (0, claude_code_1.update)($, density, function () { return d; })];
                case 2:
                    _a.sent();
                    return [2 /*return*/, d];
            }
        });
    });
}
function summaryRow($, e, id, t, isOpen, dot) {
    var _a = $.ui.resolve(e), Box = _a.Box, Text = _a.Text, Button = _a.Button;
    // O clique é tratado no hook de ui.press, pela key: a função do botão some num redesenho.
    return (<Box flexDirection="row" alignItems="center" columnGap={1}>
      {dot ? <Text color={dot}>●</Text> : null}
      <Button key={BUTTON + id} plain dimColor label={(isOpen ? '▾ ' : '▸ ') + (0, worklog_1.summaryText)(t, (0, i18n_1.getLang)())} onPress={function () { }}/>
      {t.failures > 0 ? <Text color="error">{'· ' + (0, worklog_1.failureText)(t.failures, (0, i18n_1.getLang)())}</Text> : null}
    </Box>);
}
/** A lista aberta: narração recuada e apagada, ferramentas numa linha monoespaçada; falha em vermelho. */
function openList($, e, t) {
    var _a = $.ui.resolve(e), Box = _a.Box, Text = _a.Text, Markdown = _a.Markdown;
    return (<Box flexDirection="column" paddingLeft={2} rowGap={0}>
      {t.log.map(function (entry, i) {
            return entry.kind === 'say' ? (<Box key={'s' + i} marginTop={i === 0 ? 0 : 'xs'}>
            <Markdown text={entry.text} dimColor/>
          </Box>) : (<Text key={'t' + i} dimColor={!entry.failed} color={entry.failed ? 'error' : undefined} mono wrap="truncate">
            {'› ' + entry.tool + (entry.gist ? '  ' + entry.gist : '') + (entry.failed ? '  · ' + (0, i18n_1.tr)((0, i18n_1.getLang)(), 'work.failed') : '')}
          </Text>);
        })}
    </Box>);
}
// Subagente que ainda roda fica à vista: sem o mod a linha do Agent mostra que ele trabalha, e recolhida
// essa pista sumia (visto em 2026-11-15). A lista do engine é consultada no máximo a cada 2 s.
var AGENT_TOOLS = new Set(['Agent', 'Task']);
var agentsAt = 0;
var liveAgents = new Set();
function isRunningAgent($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var id, now, list;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (e.component !== 'ToolUse' || !AGENT_TOOLS.has(String(e.props.tool)))
                        return [2 /*return*/, false];
                    if (e.props.isRunning)
                        return [2 /*return*/, true];
                    id = (_a = e.props.output) === null || _a === void 0 ? void 0 : _a.agentId;
                    if (typeof id !== 'string')
                        return [2 /*return*/, false];
                    now = Date.now();
                    if (!(now - agentsAt > 2000)) return [3 /*break*/, 2];
                    agentsAt = now;
                    return [4 /*yield*/, $.agent.list().catch(function () { return []; })];
                case 1:
                    list = (_b.sent());
                    liveAgents = new Set(list.filter(function (a) { return a.status === 'pending' || a.status === 'running' || a.status === 'waiting'; }).map(function (a) { return String(a.id); }));
                    _b.label = 2;
                case 2: return [2 /*return*/, liveAgents.has(id)];
            }
        });
    });
}
/** Fim de turno de um subagente: a linha dele volta a recolher no próximo desenho. */
function workAgentDone($) {
    agentsAt = 0;
    $.ui.invalidate('ui.render');
}
/**
 * Compacto no Desktop: a linha do turno logo acima da resposta final, e as linhas do turno como o app as
 * desenha. Lá o cabeçalho "Executou N comandos" de cada grupo, o resumo da narração longa e o pensamento
 * não passam pelo mod, e uma linha escondida deixa o vão dela (rastro de 2026-11-15).
 */
function answerWithLine($, e, next, id, t) {
    return __awaiter(this, void 0, void 0, function () {
        var Box, isOpen, dot;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    Box = $.ui.resolve(e).Box;
                    return [4 /*yield*/, (0, claude_code_1.read)($, open)];
                case 1:
                    isOpen = (_a.sent()).includes(id);
                    return [4 /*yield*/, (0, tom_1.toneHex)($).catch(function () { return undefined; })];
                case 2:
                    dot = _a.sent();
                    return [4 /*yield*/, (0, tipografia_1.typography)($, e, next)];
                case 3: return [2 /*return*/, (<Box flexDirection="column" rowGap={0}>
      {summaryRow($, e, id, t, isOpen, dot)}
      {isOpen ? [<Box key="lista">{openList($, e, t)}</Box>] : []}
      <Box key="resposta" marginTop="sm">{_a.sent()}</Box>
    </Box>)];
            }
        });
    });
}
/** Recolhe, esconde ou desenha a linha do turno no lugar do primeiro item dele. Texto que não é da linha passa pela tipografia. */
function decide($, e, next, keys, isGroup, isText) {
    return __awaiter(this, void 0, void 0, function () {
        var pass, d, agentLive, all, hit, _i, _a, key, id, t, _b, Box, Text, Markdown, tools, failed, isOpen, dot, row, _c;
        var _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    pass = function () { return (isText ? (0, tipografia_1.typography)($, e, next) : next(e)); };
                    return [4 /*yield*/, getDensity($)
                        // No Desktop o compacto não esconde linha: a linha do turno vai acima da resposta (answerWithLine).
                    ];
                case 1:
                    d = _e.sent();
                    // No Desktop o compacto não esconde linha: a linha do turno vai acima da resposta (answerWithLine).
                    if (d === 'detalhado' || (d === 'compacto' && e.surface === 'desktop'))
                        return [2 /*return*/, pass()];
                    return [4 /*yield*/, isRunningAgent($, e)];
                case 2:
                    agentLive = _e.sent();
                    return [4 /*yield*/, (0, claude_code_1.read)($, turns)];
                case 3:
                    all = (_e.sent());
                    hit = null;
                    for (_i = 0, _a = isGroup ? keys.slice(0, 1) : keys; _i < _a.length; _i++) {
                        key = _a[_i];
                        hit = (0, worklog_1.owner)(all, key);
                        if (hit)
                            break;
                    }
                    if (!hit)
                        return [2 /*return*/, pass()];
                    id = hit[0], t = hit[1];
                    // Um grupo só recolhe se todas as chamadas são do mesmo turno.
                    if (isGroup && !keys.every(function (k) { return t.items.includes(k); }))
                        return [2 /*return*/, pass()];
                    _b = $.ui.resolve(e), Box = _b.Box, Text = _b.Text, Markdown = _b.Markdown;
                    if (d === 'equilibrado') {
                        // Narração à vista, apagada e recuada; cada grupo de ferramentas numa linha só.
                        if (e.component === 'AssistantMessage') {
                            return [2 /*return*/, (<Box paddingLeft={2}>
          <Markdown text={String((_d = e.props.text) !== null && _d !== void 0 ? _d : '')} dimColor/>
        </Box>)];
                        }
                        if (e.component === 'ToolGroup') {
                            tools = e.props.calls.map(function (c) { return c.tool; });
                            failed = e.props.calls.filter(function (c) { return c.isErrored; }).length;
                            return [2 /*return*/, (<Text dimColor={failed === 0} color={failed > 0 ? 'error' : undefined} wrap="truncate">
          {'› ' + (0, worklog_1.groupCounts)(tools) + (failed > 0 ? ' · ' + (0, worklog_1.failureText)(failed, (0, i18n_1.getLang)()) : '')}
        </Text>)];
                        }
                        if (e.component === 'ToolUse') {
                            if (agentLive)
                                return [2 /*return*/, next(e)];
                            return [2 /*return*/, (<Text dimColor={!e.props.isErrored} color={e.props.isErrored ? 'error' : undefined} wrap="truncate">
          {'› ' + e.props.tool + '  ' + (0, worklog_1.gist)(e.props.input)}
        </Text>)];
                        }
                        return [2 /*return*/, <Box />];
                    }
                    return [4 /*yield*/, (0, claude_code_1.read)($, open)];
                case 4:
                    isOpen = (_e.sent()).includes(id);
                    if (!(e.component !== 'ToolResult' && keys.some(function (k) { return (0, worklog_1.isFirstKey)(t, k); }))) return [3 /*break*/, 9];
                    return [4 /*yield*/, (0, tom_1.toneHex)($).catch(function () { return undefined; })];
                case 5:
                    dot = _e.sent();
                    row = summaryRow($, e, id, t, isOpen, dot);
                    if (!isOpen && !agentLive)
                        return [2 /*return*/, row];
                    if (!agentLive) return [3 /*break*/, 7];
                    return [4 /*yield*/, next(e)];
                case 6:
                    _c = [<Box key="agente">{_e.sent()}</Box>];
                    return [3 /*break*/, 8];
                case 7:
                    _c = [];
                    _e.label = 8;
                case 8: return [2 /*return*/, (<Box flexDirection="column" rowGap={0}>
        {row}
        {isOpen ? [<Box key="lista">{openList($, e, t)}</Box>] : []}
        {_c}
      </Box>)];
                case 9: return [2 /*return*/, agentLive ? next(e) : <Box />];
            }
        });
    });
}
// O engine aceita um só hook sem matcher por evento: register.tsx e band.tsx guardam esses hooks e
// chamam as funções abaixo, que só registram o turno.
/** turn.start da conversa principal: abre o turno ao vivo e o relógio do spinner. */
function workTurnStart($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b, mine;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (e.agentId !== undefined)
                        return [2 /*return*/];
                    _a = worklog_1.newLive;
                    _b = [e.turnId];
                    return [4 /*yield*/, $.clock.now()];
                case 1:
                    live = _a.apply(void 0, _b.concat([_c.sent(), rendered]));
                    return [4 /*yield*/, (0, claude_code_1.update)($, turnoVivo, function () { return true; }).catch(function () { return undefined; })
                        // O spinner mostra o tempo do turno: um redesenho por segundo enquanto ele roda. O relógio se
                        // desliga sozinho quando o atom diz que não há turno (vale também para o de um módulo recarregado).
                    ];
                case 2:
                    _c.sent();
                    // O spinner mostra o tempo do turno: um redesenho por segundo enquanto ele roda. O relógio se
                    // desliga sozinho quando o atom diz que não há turno (vale também para o de um módulo recarregado).
                    ticker === null || ticker === void 0 ? void 0 : ticker.cancel();
                    mine = (ticker = $.clock.every(1000, function () {
                        void (0, claude_code_1.read)($, turnoVivo).then(function (isLive) {
                            if (isLive === true)
                                $.ui.invalidate('ui.render');
                            else
                                mine.cancel();
                        });
                    }));
                    return [2 /*return*/];
            }
        });
    });
}
/** Resultado de um turn.step: conta o passo e guarda a narração. */
function workStep(r) {
    var _a;
    (0, fleet_1.touch)(); // um passo de turno também é sinal de vida
    if (!live || (r === null || r === void 0 ? void 0 : r.turnId) !== live.id)
        return;
    live.steps += 1;
    var raw = String((_a = r === null || r === void 0 ? void 0 : r.answer) !== null && _a !== void 0 ? _a : '');
    if ((0, worklog_1.norm)(raw)) {
        live.items.push((0, worklog_1.textKey)(raw));
        live.log.push({ kind: 'say', text: raw.trim().slice(0, 600) });
    }
}
/** Ferramenta da conversa principal terminada: entra na lista, conta falha e arquivo editado. */
function workToolDone(e, res) {
    var id = e.tool_use_id;
    if (!live || e.agentId !== undefined || !id)
        return;
    var failed = Boolean((res === null || res === void 0 ? void 0 : res.deny) || (res === null || res === void 0 ? void 0 : res.isError));
    live.items.push('u:' + id);
    live.log.push({ kind: 'tool', tool: String(e.tool), gist: (0, worklog_1.gist)(e.input), failed: failed });
    if (failed)
        live.failures += 1;
    var file = (0, worklog_1.editedFile)(String(e.tool), e.input);
    if (file && !failed) {
        live.files.add(file);
        if (volta_1.away.on)
            volta_1.away.files.add(file);
    }
}
/** turn.complete da conversa principal: fecha o turno, guarda o resumo e atualiza o rodapé. */
function workTurnComplete($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var finished, turn;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (e.agentId !== undefined) {
                        workAgentDone($);
                        return [2 /*return*/];
                    }
                    finished = live;
                    live = null;
                    ticker === null || ticker === void 0 ? void 0 : ticker.cancel();
                    ticker = null;
                    return [4 /*yield*/, (0, claude_code_1.update)($, turnoVivo, function () { return false; }).catch(function () { return undefined; })];
                case 1:
                    _b.sent();
                    if (!finished || finished.id !== e.turnId)
                        return [2 /*return*/];
                    lastFiles = finished.files.size;
                    turn = e.reason === 'answer' ? (0, worklog_1.finish)(finished, String((_a = e.answer) !== null && _a !== void 0 ? _a : ''), e.durationMs) : null;
                    if (!turn) return [3 /*break*/, 3];
                    return [4 /*yield*/, (0, claude_code_1.update)($, turns, function (all) { return (0, worklog_1.keepLast)(all, e.turnId, turn); })
                        // Rodapé como na referência visual: "última resposta 7m 57s · 54 passos".
                    ];
                case 2:
                    _b.sent();
                    // Rodapé como na referência visual: "última resposta 7m 57s · 54 passos".
                    $.ui.status((0, i18n_1.tr)((0, i18n_1.getLang)(), 'work.last', { time: (0, worklog_1.duration)(e.durationMs), steps: (0, i18n_1.cnt)((0, i18n_1.getLang)(), turn.steps, 'step') }));
                    _b.label = 3;
                case 3:
                    // As linhas do turno já foram desenhadas antes do fim; sem isto elas não se redesenham.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/];
            }
        });
    });
}
/** Clique na linha de trabalho: abre ou fecha a lista. true quando o clique era dela. */
function workPress($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var id;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!String(e.element).startsWith(BUTTON))
                        return [2 /*return*/, false];
                    id = String(e.element).slice(BUTTON.length);
                    return [4 /*yield*/, (0, claude_code_1.update)($, open, function (list) { return (list.includes(id) ? list.filter(function (x) { return x !== id; }) : __spreadArray(__spreadArray([], list, true), [id], false)); })];
                case 1:
                    _a.sent();
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, true];
            }
        });
    });
}
function registerWork(on) {
    var _this = this;
    // Ao vivo: o spinner diz há quanto tempo o turno roda e em que passo está.
    on('ui.render', { component: 'Spinner' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var current, elapsed, _a, step, base;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    current = live;
                    if (!current)
                        return [2 /*return*/, next(e)];
                    _a = worklog_1.duration;
                    return [4 /*yield*/, $.clock.now()];
                case 1:
                    elapsed = _a.apply(void 0, [(_c.sent()) - current.startedAt]);
                    step = current.steps + 1;
                    base = (_b = e.props.message) !== null && _b !== void 0 ? _b : e.props.word;
                    return [2 /*return*/, next(__assign(__assign({}, e), { props: __assign(__assign({}, e.props), { message: base + ' · ' + elapsed + ' · ' + (0, i18n_1.tr)((0, i18n_1.getLang)(), 'work.spinner') + ' ' + step }) }))];
            }
        });
    }); });
    on('ui.render', { component: 'AssistantMessage' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var text, current, all, _a, done, _b, _c;
        var _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    // Transcrição completa (ctrl+o, --verbose): o app desenha tudo.
                    if ((_d = e.props) === null || _d === void 0 ? void 0 : _d.isExpanded)
                        return [2 /*return*/, next(e)];
                    text = (0, worklog_1.norm)(String((_f = (_e = e.props) === null || _e === void 0 ? void 0 : _e.text) !== null && _f !== void 0 ? _f : ''));
                    current = live;
                    if (!(current && !current.before.has(e.requestId))) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, claude_code_1.read)($, turns)];
                case 1:
                    all = (_g.sent());
                    if (!Object.values(all).some(function (t) { return t.final === text || t.items.includes('r:' + e.requestId); })) {
                        current.blocks[e.requestId] = text;
                        if (!current.order.includes('r:' + e.requestId))
                            current.order.push('r:' + e.requestId);
                    }
                    _g.label = 2;
                case 2:
                    (0, cache_1.addBounded)(rendered, e.requestId, RENDERED_MAX);
                    _a = e.surface === 'desktop' && text;
                    if (!_a) return [3 /*break*/, 4];
                    return [4 /*yield*/, getDensity($)];
                case 3:
                    _a = (_g.sent()) === 'compacto';
                    _g.label = 4;
                case 4:
                    if (!_a) return [3 /*break*/, 6];
                    _c = (_b = Object).entries;
                    return [4 /*yield*/, (0, claude_code_1.read)($, turns)];
                case 5:
                    done = _c.apply(_b, [(_g.sent())]).find(function (_a) {
                        var t = _a[1];
                        return t.final === text;
                    });
                    if (done)
                        return [2 /*return*/, answerWithLine($, e, next, done[0], done[1])];
                    _g.label = 6;
                case 6: return [2 /*return*/, decide($, e, next, ['r:' + e.requestId, (0, worklog_1.textKey)(text)], false, true)];
            }
        });
    }); });
    on('ui.render', { component: 'ToolGroup' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var keys, _i, keys_1, k, _a, keys_2, k;
        return __generator(this, function (_b) {
            keys = e.props.calls.map(function (c) { return c.tool_use_id; }).filter(function (x) { return !!x; }).map(function (x) { return 'u:' + x; });
            if (live)
                for (_i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
                    k = keys_1[_i];
                    if (!live.order.includes(k))
                        live.order.push(k);
                }
            for (_a = 0, keys_2 = keys; _a < keys_2.length; _a++) {
                k = keys_2[_a];
                (0, cache_1.addBounded)(grouped, k, GROUPED_MAX);
            }
            if (e.props.isExpanded || keys.length === 0)
                return [2 /*return*/, next(e)];
            return [2 /*return*/, decide($, e, next, keys, true, false)];
        });
    }); });
    // Linha de um grupo (o grupo já decidiu: recolhido ele nem desenha as linhas; aberto, todas aparecem).
    on('ui.render', { component: 'ToolUse' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var key;
        return __generator(this, function (_a) {
            key = 'u:' + e.props.tool_use_id;
            if (live && !live.order.includes(key))
                live.order.push(key);
            if (e.props.isExpanded || grouped.has(key))
                return [2 /*return*/, next(e)];
            return [2 /*return*/, decide($, e, next, [key], false, false)];
        });
    }); });
    on('ui.render', { component: 'ToolResult' }, function ($, e, next) { return __awaiter(_this, void 0, void 0, function () {
        var key;
        return __generator(this, function (_a) {
            key = 'u:' + e.props.tool_use_id;
            if (e.props.isExpanded || grouped.has(key))
                return [2 /*return*/, next(e)];
            return [2 /*return*/, decide($, e, next, [key], false, false)];
        });
    }); });
}
