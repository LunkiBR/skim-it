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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncDelegator = (this && this.__asyncDelegator) || function (o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
    function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
};
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
// skim-it: look global (paleta e o fundo fosco ligado ao estado da sessão) e tipografia da resposta.
var claude_code_1 = require("claude-code");
// Sem extensão, como o session-hue (que carrega assim); os scripts de checagem importam com .ts.
var cache_1 = require("./cache");
var look_1 = require("./look");
var ajustes_1 = require("./ajustes");
var card_1 = require("./card");
var i18n_1 = require("./i18n");
var ambient_1 = require("./ambient");
var braille_1 = require("./braille");
var work_1 = require("./work");
var band_1 = require("./band");
var fleet_1 = require("./fleet");
var gitlive_1 = require("./gitlive");
var projeto_1 = require("./projeto");
var retorno_1 = require("./retorno");
var volta_1 = require("./volta");
var tipografia_1 = require("./tipografia");
// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
var assunto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'assunto' }, '');
var links = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'links' }, { ok: false, titles: {}, links: {}, old: [] });
var peers = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'peers' }, []);
var tipografia = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'tipografia' }, false);
var turnoVivo = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'turnoVivo' }, false);
// Estado da sessão que o fundo desenha: repouso, trabalhando (turno rodando) ou esperando você
// (pergunta aberta ou pedido de permissão aberto há mais de alguns segundos, o critério do
// session-hue). Cada janela mostra uma sessão, e o hook de Backdrop desta sessão desenha o dela.
var sceneState = 'idle';
var askPendingAt = 0;
var askTool = '';
var isGitTicking = false;
// Repouso e amarelo só depois de 5 s firmes (pedido de 2026-11-17): o turno curto que a notificação de uma
// tarefa em segundo plano abre e o classificador do modo automático decidindo não piscam a tela. Só o
// desenho espera; o agente nem sabe disso.
var QUIET_MS = 5000;
var idleTimer;
var sceneCache = new Map();
function setScene($, next) {
    if (sceneState === next)
        return;
    sceneState = next;
    // O fundo já desenhado só muda com um redesenho.
    $.ui.invalidate('ui.render');
}
// Fim de turno: repouso quando, QUIET_MS depois, nenhum turno roda e nenhum agente ou comando segue em segundo plano.
function settleIdle($) {
    idleTimer === null || idleTimer === void 0 ? void 0 : idleTimer.cancel();
    idleTimer = $.clock.after(QUIET_MS, function () {
        idleTimer = undefined;
        void (0, claude_code_1.read)($, turnoVivo).then(function (isLive) {
            if (isLive === true)
                return;
            if ((0, fleet_1.hasBackground)())
                settleIdle($);
            else
                setScene($, 'idle');
        });
    });
}
// Até 6 cenas guardadas (3 estados de um ou dois projetos): com a arte cada uma tem uns 100 KB, e a RAM é o gargalo.
function sceneFor(state, arte) {
    var key = state + '|' + Math.round(ajustes_1.lookState.hue) + '|' + (arte !== null && arte !== void 0 ? arte : '');
    return (0, cache_1.memo)(sceneCache, key, function () { return (0, ambient_1.ambientScene)({ hue: ajustes_1.lookState.hue, state: state, arte: arte }); }, 6);
}
// Um pedido de permissão aberto foi resolvido (aprovado, ou negado: negado nunca dispara tool.call).
function resumeAsk($) {
    if (askPendingAt === 0)
        return;
    askPendingAt = 0;
    setScene($, 'working');
    (0, fleet_1.fleetResume)($);
}
var register = function (on) {
    // Um só caminho para AssistantMessage: a linha de trabalho decide e, se não é dela, desenha a tipografia.
    (0, work_1.registerWork)(on);
    (0, band_1.registerBand)(on);
    (0, card_1.registerCard)(on);
    // O recarregamento a quente roda register e session.start de novo: o que precisa existir
    // (comando, frota, relógios) nasce aqui, idempotente.
    on('session.start', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var saved;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, ajustes_1.loadLang)($)];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, (0, ajustes_1.registerCommand)($)];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, $.store.get('tipografia')];
                case 3:
                    saved = (_a.sent()) === true;
                    return [4 /*yield*/, (0, claude_code_1.update)($, tipografia, function () { return saved; })];
                case 4:
                    _a.sent();
                    return [4 /*yield*/, (0, work_1.loadDensity)($)
                        // A primeira versão fixava "look não desenhado" no rodapé; o status fica até alguém limpar.
                    ];
                case 5:
                    _a.sent();
                    // A primeira versão fixava "look não desenhado" no rodapé; o status fica até alguém limpar.
                    $.ui.status(undefined);
                    return [4 /*yield*/, (0, projeto_1.loadProject)($)];
                case 6:
                    _a.sent();
                    return [4 /*yield*/, (0, volta_1.voltaStart)($)];
                case 7:
                    _a.sent();
                    return [4 /*yield*/, (0, ajustes_1.applyLook)($)];
                case 8:
                    _a.sent();
                    return [4 /*yield*/, (0, fleet_1.startFleet)($)];
                case 9:
                    _a.sent();
                    if (!isGitTicking) {
                        isGitTicking = true;
                        void (0, gitlive_1.loadGit)($);
                        $.clock.every(gitlive_1.GIT_EVERY_MS, function () { return void (0, gitlive_1.loadGit)($); });
                    }
                    // Ao carregar ou recarregar, as respostas já na tela passam pela tipografia salva.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, next(e)];
            }
        });
    }); });
    // Como o plugin oficial theme-examples: o look vai de novo a cada mensagem, para a janela que
    // só pega o tema durante um turno. O trabalho do look corre ao lado da mensagem, sem segurá-la.
    on('prompt.submit', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var kind, isOwner, text, _a, _b, isStructured, _c, _d;
        var _e, _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    kind = (_e = e.origin) === null || _e === void 0 ? void 0 : _e.kind;
                    isOwner = kind === 'composer' || kind === 'bridge';
                    // O look segue quem digitou por último: notificação de tarefa e despertador não o roubam.
                    if (!kind || isOwner)
                        void (0, projeto_1.loadProject)($).then(function () { return (0, ajustes_1.applyLook)($); }).catch(function () { return undefined; });
                    _h.label = 1;
                case 1:
                    _h.trys.push([1, 5, , 6]);
                    return [4 /*yield*/, (0, volta_1.voltaPrompt)($, e)
                        // Só um pedido seu limpa "pronta para revisar" e "terminou perguntando"; notificação e despertador não.
                    ];
                case 2:
                    _h.sent();
                    // Só um pedido seu limpa "pronta para revisar" e "terminou perguntando"; notificação e despertador não.
                    if (isOwner)
                        (0, fleet_1.fleetPrompt)($);
                    text = ((_f = e.text) !== null && _f !== void 0 ? _f : '').trim();
                    _a = isOwner && text && !text.startsWith('/');
                    if (!_a) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, claude_code_1.read)($, assunto)];
                case 3:
                    _a = !(_h.sent());
                    _h.label = 4;
                case 4:
                    // Primeiro pedido: assunto provisório pelo Haiku, sem esperar.
                    if (_a)
                        void (0, fleet_1.retopic)($, text);
                    return [3 /*break*/, 6];
                case 5:
                    _b = _h.sent();
                    return [3 /*break*/, 6];
                case 6:
                    _d = !e.command;
                    if (!_d) return [3 /*break*/, 8];
                    return [4 /*yield*/, (0, claude_code_1.read)($, tipografia)];
                case 7:
                    _d = (_h.sent()) === true;
                    _h.label = 8;
                case 8:
                    _c = _d;
                    if (!_c) return [3 /*break*/, 10];
                    return [4 /*yield*/, $.session.surfaces().catch(function () { return []; })];
                case 9:
                    _c = (_h.sent()).includes('desktop');
                    _h.label = 10;
                case 10:
                    isStructured = _c;
                    return [2 /*return*/, next(isStructured ? __assign(__assign({}, e), { context: __spreadArray(__spreadArray([], ((_g = e.context) !== null && _g !== void 0 ? _g : []), true), [tipografia_1.SECTIONS_PROMPT], false) }) : e)];
            }
        });
    }); });
    // A cena do fundo: só o Desktop tem espaço atrás da conversa.
    on('ui.render', { component: 'Backdrop' }, function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var props, name, Svg, alt, arte, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    props = e.props;
                    name = typeof props.scene === 'string' ? props.scene : typeof props.id === 'string' ? props.id : undefined;
                    if (props.plugin !== 'skim-it' || name !== look_1.SCENE_ID || (e.surface !== 'desktop' && e.surface !== 'mobile'))
                        return [2 /*return*/, next(e)];
                    Svg = $.ui.resolve(e).Svg;
                    alt = (0, i18n_1.tr)((0, i18n_1.getLang)(), ('alt.' + sceneState));
                    _a = braille_1.parseArte;
                    return [4 /*yield*/, $.store.get('fundoArte')];
                case 1:
                    arte = _a.apply(void 0, [_b.sent()]);
                    return [2 /*return*/, <Svg isInteractive alt={alt} source={sceneFor(sceneState, arte)}/>];
            }
        });
    }); });
    // Turno da conversa principal: trabalhando enquanto roda, repouso no fim. O atom `turnoVivo` é ligado
    // e desligado pelo work.tsx (turn.start e turn.complete).
    on('turn.start', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, work_1.workTurnStart)($, e)];
                case 1:
                    _a.sent();
                    if (e.agentId === undefined) {
                        (0, volta_1.voltaTurnStart)(e);
                        setScene($, 'working');
                        (0, fleet_1.fleetWorking)($);
                    }
                    return [2 /*return*/, next(e)];
            }
        });
    }); });
    on('turn.complete', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var answered;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, (0, work_1.workTurnComplete)($, e)];
                case 1:
                    _b.sent();
                    if (e.agentId === undefined) {
                        askPendingAt = 0;
                        settleIdle($);
                        try {
                            answered = e.reason === 'answer';
                            (0, fleet_1.fleetDone)($, (0, work_1.editedNow)(), answered, answered && (0, retorno_1.endsAsking)(String((_a = e.answer) !== null && _a !== void 0 ? _a : '')));
                            void (0, fleet_1.fleetCommits)($, answered);
                            void (0, volta_1.voltaTurnComplete)($, e);
                            void (0, gitlive_1.loadGit)($);
                            if (answered)
                                void (0, fleet_1.retopicFromSession)($);
                        }
                        catch (_c) {
                            // a frota nunca atrapalha o fim do turno
                        }
                    }
                    return [2 /*return*/, next(e)];
            }
        });
    }); });
    // Um passo novo da conversa principal: se um pedido de permissão ainda estava aberto, ele foi negado
    // (negar não dispara tool.call), e o modelo já segue.
    on('turn.step', function ($, e, next) {
        return __asyncGenerator(this, arguments, function () {
            var r;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (e.agentId === undefined)
                            resumeAsk($);
                        return [5 /*yield**/, __values(__asyncDelegator(__asyncValues(next(e))))];
                    case 1: return [4 /*yield*/, __await.apply(void 0, [_a.sent()])];
                    case 2:
                        r = _a.sent();
                        (0, work_1.workStep)(r);
                        return [4 /*yield*/, __await(r)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    });
    // Pedido de permissão: só conta como espera se continuar aberto depois de alguns segundos (no
    // modo automático quem decide é o classificador, sem você).
    on('tool.check', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var verdict, at_1, _a;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, next(e)];
                case 1:
                    verdict = _c.sent();
                    if (e.agentId !== undefined)
                        return [2 /*return*/, verdict];
                    if (!((verdict === null || verdict === void 0 ? void 0 : verdict.decision) === 'ask')) return [3 /*break*/, 3];
                    return [4 /*yield*/, $.clock.now()];
                case 2:
                    at_1 = (askPendingAt = _c.sent());
                    askTool = String((_b = e.tool) !== null && _b !== void 0 ? _b : 'ferramenta');
                    $.clock.after(QUIET_MS, function () {
                        if (askPendingAt !== at_1)
                            return;
                        // Só espera se o turno ainda roda (turn.complete já zerou o pedido, mas a tela não mente).
                        void (0, claude_code_1.read)($, turnoVivo).then(function (running) {
                            if (askPendingAt !== at_1 || running !== true)
                                return;
                            setScene($, 'waiting');
                            (0, fleet_1.fleetWaiting)($, ('aprovar ' + askTool));
                        });
                    });
                    return [3 /*break*/, 6];
                case 3:
                    _a = askPendingAt !== 0;
                    if (!_a) return [3 /*break*/, 5];
                    return [4 /*yield*/, $.clock.now()];
                case 4:
                    _a = (_c.sent()) - askPendingAt > QUIET_MS;
                    _c.label = 5;
                case 5:
                    if (_a) {
                        // Outra checagem sem pedido, bem depois do aberto: aquele foi resolvido (negado, por exemplo).
                        resumeAsk($);
                    }
                    _c.label = 6;
                case 6: return [2 /*return*/, verdict];
            }
        });
    }); });
    // A ferramenta começou a rodar: um pedido de permissão aberto foi respondido. A pergunta de
    // múltipla escolha espera você até a resposta voltar.
    on('tool.call', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var asking, res, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (e.agentId !== undefined)
                        return [2 /*return*/, next(e)];
                    (0, fleet_1.touch)();
                    resumeAsk($);
                    asking = e.tool === 'AskUserQuestion';
                    if (asking) {
                        setScene($, 'waiting');
                        (0, fleet_1.fleetWaiting)($, 'responder pergunta');
                    }
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, , 3, 6]);
                    return [4 /*yield*/, next(e)];
                case 2:
                    res = _b.sent();
                    (0, work_1.workToolDone)(e, res);
                    return [2 /*return*/, res];
                case 3:
                    _a = asking;
                    if (!_a) return [3 /*break*/, 5];
                    return [4 /*yield*/, (0, claude_code_1.read)($, turnoVivo)];
                case 4:
                    _a = (_b.sent());
                    _b.label = 5;
                case 5:
                    // Só volta a "trabalhando" se o turno ainda roda: depois de um turno interrompido não há o que retomar.
                    if (_a) {
                        setScene($, 'working');
                        (0, fleet_1.fleetResume)($);
                    }
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); });
    // Fim do turno clássico: o que continua em segundo plano (agentes, comandos, despertadores).
    on('classic.Stop', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            try {
                (0, fleet_1.fleetStop)($, e);
            }
            catch (_b) {
                // idem
            }
            return [2 /*return*/, next(e)];
        });
    }); });
    // Desenho vindo do Desktop com o look ainda não pintado: o Desktop está conectado, tenta de novo.
    on('ui.render', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(e.surface === 'desktop' && !ajustes_1.lookState.painted && !ajustes_1.lookState.retrying)) return [3 /*break*/, 2];
                    ajustes_1.lookState.retrying = true;
                    return [4 /*yield*/, (0, ajustes_1.applyLook)($)];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2: return [2 /*return*/, next(e)];
            }
        });
    }); });
    // No início da sessão o Desktop pode ainda não estar conectado; ao conectar, o look vai de novo
    // (e a frota, se o session.start não chegou a levantá-la).
    on('session.attach', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var joined;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, next(e)];
                case 1:
                    joined = _a.sent();
                    return [4 /*yield*/, (0, ajustes_1.applyLook)($)];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, (0, fleet_1.startFleet)($)];
                case 3:
                    _a.sent();
                    return [2 /*return*/, joined];
            }
        });
    }); });
    // `/skim-it:ajustes` vem de commands/ajustes.md: um comando em arquivo aparece na lista já na tela de
    // sessão nova, antes de a sessão registrar o `/skim-it` (visto em 2026-11-17). O mod o responde abrindo
    // o cartão; o texto do arquivo só chega ao modelo se o mod não carregou.
    on('command.run', { command: 'skim-it:ajustes' }, function ($) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, card_1.openCard)($)];
                case 1:
                    _a.sent();
                    return [2 /*return*/, { text: (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.card') }];
            }
        });
    }); }).catch(function ($, e, next) { return next(e); }); // falhou: o comando roda e o texto do arquivo avisa o modelo
    // Os argumentos são lidos em i18n.ts (pt e en); o que cada um faz mora em ajustes.ts, que o cartão
    // de ajustes chama também. Palavra que não conheço abre o cartão e diz a mais perto.
    on('command.run', { command: 'skim-it' }, function ($, e) { return __awaiter(void 0, void 0, void 0, function () {
        var lang, c, _a, isOn, isOn, fleet, desk, now;
        var _b, _c, _d, _e, _f, _g, _h, _j, _k;
        var _l;
        return __generator(this, function (_m) {
            switch (_m.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    c = (0, i18n_1.parseCommand)((_l = e.args) !== null && _l !== void 0 ? _l : '', lang);
                    _a = c.cmd;
                    switch (_a) {
                        case 'tipografia': return [3 /*break*/, 1];
                        case 'densidade': return [3 /*break*/, 3];
                        case 'painel': return [3 /*break*/, 5];
                        case 'look': return [3 /*break*/, 7];
                        case 'fundo': return [3 /*break*/, 9];
                        case 'cor': return [3 /*break*/, 11];
                        case 'arte': return [3 /*break*/, 13];
                        case 'importar': return [3 /*break*/, 15];
                        case 'idioma': return [3 /*break*/, 17];
                        case 'demo': return [3 /*break*/, 19];
                        case 'ajustes': return [3 /*break*/, 22];
                        case 'desconhecido': return [3 /*break*/, 24];
                    }
                    return [3 /*break*/, 26];
                case 1:
                    _b = {};
                    return [4 /*yield*/, (0, ajustes_1.setTipografia)($, c.on)];
                case 2: return [2 /*return*/, (_b.text = _m.sent(), _b)];
                case 3:
                    _c = {};
                    return [4 /*yield*/, (0, ajustes_1.setDensidade)($, c.value)];
                case 4: return [2 /*return*/, (_c.text = _m.sent(), _c)];
                case 5:
                    _d = {};
                    return [4 /*yield*/, (0, ajustes_1.alternarPainel)($)];
                case 6: return [2 /*return*/, (_d.text = _m.sent(), _d)];
                case 7:
                    _e = {};
                    return [4 /*yield*/, (0, ajustes_1.setLook)($, c.on)];
                case 8: return [2 /*return*/, (_e.text = _m.sent(), _e)];
                case 9:
                    _f = {};
                    return [4 /*yield*/, (0, ajustes_1.setFundoSegue)($, c.on)];
                case 10: return [2 /*return*/, (_f.text = _m.sent(), _f)];
                case 11:
                    _g = {};
                    return [4 /*yield*/, (0, ajustes_1.setCor)($, c.value)];
                case 12: return [2 /*return*/, (_g.text = _m.sent(), _g)];
                case 13:
                    _h = {};
                    return [4 /*yield*/, (0, ajustes_1.setArte)($, c.value)];
                case 14: return [2 /*return*/, (_h.text = _m.sent(), _h)];
                case 15:
                    _j = {};
                    return [4 /*yield*/, (0, ajustes_1.runImportar)($, c.mode)];
                case 16: return [2 /*return*/, (_j.text = _m.sent(), _j)];
                case 17:
                    _k = {};
                    return [4 /*yield*/, (0, ajustes_1.setIdioma)($, c.value)];
                case 18: return [2 /*return*/, (_k.text = _m.sent(), _k)];
                case 19: return [4 /*yield*/, $.store.get('demo')];
                case 20:
                    isOn = (_m.sent()) !== true;
                    return [4 /*yield*/, $.store.set('demo', isOn)];
                case 21:
                    _m.sent();
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, { text: (0, i18n_1.tr)(lang, isOn ? 'cmd.demoOn' : 'cmd.demoOff') }];
                case 22: return [4 /*yield*/, (0, card_1.openCard)($)];
                case 23:
                    _m.sent();
                    return [2 /*return*/, { text: (0, i18n_1.tr)(lang, 'cmd.card') }];
                case 24: return [4 /*yield*/, (0, card_1.openCard)($)];
                case 25:
                    _m.sent();
                    return [2 /*return*/, { text: (0, i18n_1.unknownText)(lang, c) }];
                case 26: return [4 /*yield*/, (0, claude_code_1.read)($, tipografia)];
                case 27:
                    isOn = _m.sent();
                    return [4 /*yield*/, (0, claude_code_1.read)($, peers)];
                case 28:
                    fleet = (_m.sent()).length;
                    return [4 /*yield*/, (0, claude_code_1.read)($, links)];
                case 29:
                    desk = (_m.sent()).ok ? (0, i18n_1.tr)(lang, 'help.deskOk') : (0, i18n_1.tr)(lang, 'help.deskDown');
                    now = (0, i18n_1.tr)(lang, 'help.now', { tip: (0, i18n_1.tr)(lang, isOn ? 'help.on' : 'help.off'), look: (0, ajustes_1.lookNoteText)(), scene: (0, i18n_1.tr)(lang, ('scene.' + sceneState)), fleet: (0, i18n_1.cnt)(lang, fleet, 'help.fleet'), desk: desk });
                    return [2 /*return*/, { text: (0, i18n_1.tr)(lang, 'help') + '\n\n' + now }];
            }
        });
    }); });
};
exports.register = register;
