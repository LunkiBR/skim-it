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
Object.defineProperty(exports, "__esModule", { value: true });
exports.lookNoteText = exports.lookState = void 0;
exports.applyLook = applyLook;
exports.storedLang = storedLang;
exports.autoLang = autoLang;
exports.loadLang = loadLang;
exports.registerCommand = registerCommand;
exports.setIdioma = setIdioma;
exports.setTipografia = setTipografia;
exports.setDensidade = setDensidade;
exports.alternarPainel = alternarPainel;
exports.setLook = setLook;
exports.setFundoSegue = setFundoSegue;
exports.setArte = setArte;
exports.setCor = setCor;
exports.applyCor = applyCor;
exports.runImportar = runImportar;
// Ajustes do skim-it (v0.5): o que o comando /skim-it e o cartão de ajustes (card.tsx) fazem, num lugar
// só, e o idioma do mod. O register.tsx lê os comandos; o cartão chama as mesmas funções.
var claude_code_1 = require("claude-code");
var fleet_1 = require("./fleet");
var i18n_1 = require("./i18n");
var importar_1 = require("./importar");
var look_1 = require("./look");
var project_1 = require("./project");
var projeto_1 = require("./projeto");
var work_1 = require("./work");
// O engine só aceita read e update de um atom declarado neste arquivo: a mesma referência (plugin e key
// literais, mesmo valor inicial) do arquivo dono, declarada de novo aqui.
var projeto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'projeto' }, { root: '', hue: look_1.SCENE_HUE, tipo: 'projeto', hasConfig: false });
var tipografia = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'tipografia' }, false);
// O que a última aplicação do look disse, para o /skim-it ajuda mostrar. Terminal e editores não
// desenham look, então nada fica preso na linha de status. O look só conta como pintado quando o engine
// diz isDrawn; até lá, o primeiro desenho vindo do Desktop tenta de novo, uma vez por carga do módulo.
// hue: matiz do fundo desta sessão (o do projeto com "fundo segue" ligado, senão o base).
exports.lookState = { note: '', painted: false, retrying: false, unpaintedShown: false, hue: look_1.SCENE_HUE };
var lookNoteText = function () { return exports.lookState.note || (0, i18n_1.tr)((0, i18n_1.getLang)(), 'look.unset'); };
exports.lookNoteText = lookNoteText;
function applyLook($) {
    return __awaiter(this, void 0, void 0, function () {
        var lang, args, kind, state, hasOwn, _a, made, bad, set, error_1, surf;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    return [4 /*yield*/, $.store.get('look')];
                case 1:
                    if ((_b.sent()) === false)
                        return [2 /*return*/, (exports.lookState.note = (0, i18n_1.tr)(lang, 'look.off'))];
                    args = look_1.LOOK;
                    kind = (0, i18n_1.tr)(lang, 'look.base');
                    exports.lookState.hue = look_1.SCENE_HUE;
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 2:
                    state = (_b.sent());
                    _a = state.root !== '';
                    if (!_a) return [3 /*break*/, 4];
                    return [4 /*yield*/, $.store.get((0, project_1.colorKey)(state.root))];
                case 3:
                    _a = typeof (_b.sent()) === 'number';
                    _b.label = 4;
                case 4:
                    hasOwn = _a;
                    return [4 /*yield*/, $.store.get('fundoSegue')];
                case 5:
                    if (((_b.sent()) !== false || hasOwn) && state.root) {
                        made = (0, projeto_1.lookFor)(state);
                        bad = made.problems.find(function (line) { return line.startsWith("Desktop won't paint"); });
                        if (bad)
                            kind = (0, i18n_1.tr)(lang, 'look.baseBad', { why: bad.slice(0, 100) });
                        else {
                            args = (0, look_1.lookArgs)(made.theme);
                            exports.lookState.hue = state.hue;
                            kind = (0, i18n_1.tr)(lang, 'look.project', { hue: Math.round(state.hue), extra: (state.intensidade ? ', ' + state.intensidade : '') + (state.hasConfig ? ', skim-it.json' : '') });
                        }
                    }
                    if (args === look_1.LOOK && look_1.UNPAINTED && !exports.lookState.unpaintedShown) {
                        exports.lookState.unpaintedShown = true;
                        $.ui.toast(look_1.UNPAINTED);
                    }
                    _b.label = 6;
                case 6:
                    _b.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, $.theme.set(args)];
                case 7:
                    set = _b.sent();
                    return [3 /*break*/, 9];
                case 8:
                    error_1 = _b.sent();
                    // Um engine que recuse o formato não pode derrubar o início da sessão nem a mensagem.
                    return [2 /*return*/, (exports.lookState.note = (0, i18n_1.tr)(lang, 'look.refused', { err: String(error_1) }))];
                case 9:
                    exports.lookState.painted = set.isDrawn;
                    return [4 /*yield*/, $.session.surfaces()];
                case 10:
                    surf = (_b.sent()).join(',') || (0, i18n_1.tr)(lang, 'look.none');
                    exports.lookState.note = set.isDrawn
                        ? (0, i18n_1.tr)(lang, 'look.applied', { kind: kind, surf: surf })
                        : (0, i18n_1.tr)(lang, 'look.notDrawn', { kind: kind, kept: set.requestId ? (0, i18n_1.tr)(lang, 'look.kept') : '', reason: set.reason, surf: surf });
                    if ((0, projeto_1.configProblem)())
                        exports.lookState.note += '; ' + (0, projeto_1.configProblem)();
                    return [2 /*return*/, exports.lookState.note];
            }
        });
    });
}
// ---- idioma ----
/** O idioma pelas regras de resolveLang, com o `language` do Claude Code e o locale lidos agora. */
function resolveFor($, override) {
    return __awaiter(this, void 0, void 0, function () {
        var setting, _a, locale;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, $.settings.read({ key: 'language' })];
                case 1:
                    setting = _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    _a = _b.sent();
                    return [3 /*break*/, 3];
                case 3:
                    try {
                        locale = Intl.DateTimeFormat().resolvedOptions().locale;
                    }
                    catch (_c) {
                        // Intl pode faltar
                    }
                    return [2 /*return*/, (0, i18n_1.resolveLang)(override, typeof setting === 'string' ? setting : undefined, locale)];
            }
        });
    });
}
/** O que o usuário escolheu: 'auto' (padrão), 'pt' ou 'en'. */
function storedLang($) {
    return __awaiter(this, void 0, void 0, function () {
        var v;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.get('idioma')];
                case 1:
                    v = _a.sent();
                    return [2 /*return*/, v === 'pt' || v === 'en' ? v : 'auto'];
            }
        });
    });
}
/** O idioma que valeria no automático, para o cartão dizer "Automático (Português)". */
function autoLang($) {
    return resolveFor($, undefined);
}
/** Lê a escolha guardada e o idioma do Claude Code e fixa o idioma do mod. */
function loadLang($) {
    return __awaiter(this, void 0, void 0, function () {
        var choice, lang;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, storedLang($)];
                case 1:
                    choice = _a.sent();
                    return [4 /*yield*/, resolveFor($, choice === 'auto' ? undefined : choice)];
                case 2:
                    lang = _a.sent();
                    (0, i18n_1.setLang)(lang);
                    return [2 /*return*/, lang];
            }
        });
    });
}
/** O comando com a descrição no idioma atual; idempotente. */
function registerCommand($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.command.register({ name: 'skim-it', description: (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.description'), immediate: true })];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
function setIdioma($, value) {
    return __awaiter(this, void 0, void 0, function () {
        var lang;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set('idioma', value)];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, loadLang($)];
                case 2:
                    lang = _a.sent();
                    return [4 /*yield*/, registerCommand($).catch(function () { return undefined; })];
                case 3:
                    _a.sent();
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, (0, i18n_1.tr)(lang, value === 'auto' ? 'cmd.langAuto' : 'cmd.lang', { name: i18n_1.LANG_NAME[lang] })];
            }
        });
    });
}
// ---- ajustes: cada um devolve o texto que o comando responde ----
function setTipografia($, isOn) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set('tipografia', isOn)];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, tipografia, function () { return isOn; })
                        // Respostas já desenhadas só mudam com um redesenho. Outras janelas leem ao reabrir.
                    ];
                case 2:
                    _a.sent();
                    // Respostas já desenhadas só mudam com um redesenho. Outras janelas leem ao reabrir.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), isOn ? 'cmd.tipOn' : 'cmd.tipOff')];
            }
        });
    });
}
function setDensidade($, d) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, work_1.setDensity)($, d)];
                case 1:
                    _a.sent();
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.dens', { v: (0, i18n_1.tr)((0, i18n_1.getLang)(), ('d.' + d)) })];
            }
        });
    });
}
function alternarPainel($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, fleet_1.togglePanel)($)];
                case 1:
                    _a.sent();
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.panel')];
            }
        });
    });
}
function setLook($, isOn) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set('look', isOn)];
                case 1:
                    _a.sent();
                    if (isOn)
                        return [2 /*return*/, applyLook($)];
                    return [4 /*yield*/, $.theme.clear()];
                case 2:
                    _a.sent();
                    exports.lookState.note = (0, i18n_1.tr)((0, i18n_1.getLang)(), 'look.off');
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.lookOff')];
            }
        });
    });
}
function setFundoSegue($, isOn) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b;
        var _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, $.store.set('fundoSegue', isOn)];
                case 1:
                    _d.sent();
                    _a = i18n_1.tr;
                    _b = [(0, i18n_1.getLang)(), isOn ? 'cmd.fundoOn' : 'cmd.fundoOff'];
                    _c = {};
                    return [4 /*yield*/, applyLook($)];
                case 2: return [2 /*return*/, _a.apply(void 0, _b.concat([(_c.look = _d.sent(), _c)]))];
            }
        });
    });
}
/** A arte do fundo: nebulosa, correntes ou nenhuma (só o fundo fosco). Vale para todos os projetos; a cor segue cada um. */
function setArte($, value) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set('fundoArte', value)
                    // O fundo já desenhado só muda com um redesenho.
                ];
                case 1:
                    _a.sent();
                    // O fundo já desenhado só muda com um redesenho.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cmd.arte', { name: (0, i18n_1.tr)((0, i18n_1.getLang)(), ('arte.' + value)) })];
            }
        });
    });
}
/** A cor deste projeto, escolhida por você: nome da paleta, #rrggbb ou auto. Fica no store do plugin (só sua; nenhum arquivo muda) e vence o arquivo de marca. */
function setCor($, value) {
    return __awaiter(this, void 0, void 0, function () {
        var lang, root, r;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 1:
                    root = (_a.sent()).root;
                    if (!root)
                        return [2 /*return*/, (0, i18n_1.tr)(lang, 'cmd.noProject')];
                    r = (0, project_1.parseColorArg)(value, lang);
                    if ('error' in r)
                        return [2 /*return*/, r.error];
                    return [2 /*return*/, applyCor($, root, r.hue, r.label)];
            }
        });
    });
}
/** Grava a cor escolhida (hue null volta ao automático), refaz o look e redesenha. O cartão chama direto, com o matiz do botão. */
function applyCor($, root, hue, label) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, $.store.set((0, project_1.colorKey)(root), hue !== null && hue !== void 0 ? hue : 'auto')];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, (0, projeto_1.loadProject)($)];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, applyLook($)
                        // O cartão, a band e o fundo já desenhados só mudam com um redesenho.
                    ];
                case 3:
                    _a.sent();
                    // O cartão, a band e o fundo já desenhados só mudam com um redesenho.
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/, (0, i18n_1.tr)((0, i18n_1.getLang)(), hue === null ? 'cmd.corAuto' : 'cmd.corSet', { name: label })];
            }
        });
    });
}
/** propor = importar; aprovar = importar aprovar; aprovar! = importar aprovar! */
function runImportar($, mode) {
    return __awaiter(this, void 0, void 0, function () {
        var lang, root, done, _a, error_2;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 8, , 9]);
                    return [4 /*yield*/, (0, claude_code_1.read)($, projeto)];
                case 2:
                    root = (_b.sent()).root;
                    if (!root)
                        return [2 /*return*/, (0, i18n_1.tr)(lang, 'cmd.noProject')];
                    if (!(mode === 'propor')) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, importar_1.importar)($, root)];
                case 3: return [2 /*return*/, _b.sent()];
                case 4: return [4 /*yield*/, (0, importar_1.aprovar)($, root, mode === 'aprovar!')];
                case 5:
                    done = _b.sent();
                    if (!done.ok)
                        return [2 /*return*/, done.text];
                    return [4 /*yield*/, (0, projeto_1.loadProject)($)];
                case 6:
                    _b.sent();
                    _a = done.text + ' ';
                    return [4 /*yield*/, applyLook($)];
                case 7: return [2 /*return*/, _a + (_b.sent())];
                case 8:
                    error_2 = _b.sent();
                    return [2 /*return*/, (0, i18n_1.tr)(lang, 'cmd.importFail', { err: String(error_2) })];
                case 9: return [2 /*return*/];
            }
        });
    });
}
