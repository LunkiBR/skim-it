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
exports.hasBackground = exports.touch = exports.myHost = exports.myId = exports.turnoVivo = exports.arquivarIds = exports.assunto = exports.links = exports.confirma = exports.hojeAberto = exports.painel = exports.peers = void 0;
exports.rootOf = rootOf;
exports.publish = publish;
exports.sweep = sweep;
exports.loadLinks = loadLinks;
exports.openSession = openSession;
exports.askArchive = askArchive;
exports.clearArchive = clearArchive;
exports.confirmArchive = confirmArchive;
exports.togglePanel = togglePanel;
exports.retopic = retopic;
exports.retopicFromSession = retopicFromSession;
exports.fleetPrompt = fleetPrompt;
exports.fleetWorking = fleetWorking;
exports.fleetWaiting = fleetWaiting;
exports.fleetResume = fleetResume;
exports.fleetDone = fleetDone;
exports.fleetCommits = fleetCommits;
exports.fleetStop = fleetStop;
exports.startFleet = startFleet;
// Sessões em paralelo (v0.3), parte de execução: cada sessão grava o próprio PeerFile em
// ~/.claude/skim-it/fleet/<id>.json (batimento de 30 s e a cada mudança de estado), lê os das outras
// a cada 5 s e lê do Desktop (ccd_session_mgmt) título, mãe e sessões antigas. A lógica pura mora
// em fleetcore.ts. Portado do fleet.tsx do session-hue.
var claude_code_1 = require("claude-code");
var fleetcore_1 = require("./fleetcore");
var i18n_1 = require("./i18n");
var topic_1 = require("./topic");
// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
exports.peers = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'peers' }, []);
exports.painel = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'painel' }, false);
exports.hojeAberto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'hojeAberto' }, false);
exports.confirma = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'confirma' }, false);
exports.links = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'links' }, { ok: false, titles: {}, links: {}, old: [] });
exports.assunto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'assunto' }, '');
// Ids que o painel listou no passo de confirmar o arquivamento: só esses são arquivados.
exports.arquivarIds = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'arquivarIds' }, []);
// Turno da conversa principal rodando; vive no atom para sobreviver a um recarregamento.
exports.turnoVivo = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'turnoVivo' }, false);
var HEARTBEAT_MS = 30000;
var SWEEP_MS = 5000;
var LINKS_EVERY = 6; // varreduras: 30 s
var MCP_MS = 10000; // teto de cada chamada ao MCP do Desktop
// Estado desta sessão. `base` é o estado sem segundo plano; o tipo 'background' sai de `base` + `background`.
var me = {
    id: '',
    host: '',
    parentHost: undefined,
    root: '',
    cwd: '',
    label: '',
    base: 'idle',
    waitingWhat: undefined,
    background: undefined,
    lastTurnAt: 0,
    lastEventAt: 0,
    startedAt: 0,
    editedFiles: 0,
    askedAtEnd: false, // o último turno terminou perguntando
    turnStartAt: 0,
    turnSeq: 0,
};
var isStarting = false;
var sweeps = 0;
var topicBusy = false;
var linksBusy = false;
var timers = [];
var myId = function () { return me.id; };
exports.myId = myId;
var myHost = function () { return me.host; };
exports.myHost = myHost;
function home($) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b;
        var _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _a = String;
                    return [4 /*yield*/, $.env.get('USERPROFILE')];
                case 1:
                    if (!((_c = (_e.sent())) !== null && _c !== void 0)) return [3 /*break*/, 2];
                    _b = _c;
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, $.env.get('HOME')];
                case 3:
                    _b = (_e.sent());
                    _e.label = 4;
                case 4: return [2 /*return*/, _a.apply(void 0, [(_d = _b) !== null && _d !== void 0 ? _d : '']).replace(/\\/g, '/')];
            }
        });
    });
}
function fleetDir($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, home($)];
                case 1: return [2 /*return*/, (_a.sent()) + '/.claude/skim-it/fleet'];
            }
        });
    });
}
// Raiz do projeto: o diretório comum do git (worktrees caem no mesmo projeto); fora do git, a pasta.
function rootOf($, cwd) {
    return __awaiter(this, void 0, void 0, function () {
        var out, common, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, $.process.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd: cwd, timeoutMs: 8000 })];
                case 1:
                    out = _b.sent();
                    common = out.exitCode === 0 ? String(out.stdout).trim() : '';
                    return [2 /*return*/, (0, fleetcore_1.normPath)(common ? common.replace(/[\\/]\.git[\\/]?$/, '') : cwd)];
                case 2:
                    _a = _b.sent();
                    return [2 /*return*/, (0, fleetcore_1.normPath)(cwd)];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function snapshot(now, topic) {
    var kind = (me.base === 'idle' || me.base === 'review') && me.background ? 'background' : me.base;
    var p = {
        id: me.id,
        host: me.host,
        root: me.root,
        cwd: me.cwd,
        label: me.label,
        topic: topic,
        kind: kind,
        lastTurnAt: me.lastTurnAt,
        lastEventAt: me.lastEventAt,
        startedAt: me.startedAt,
        updatedAt: now,
        editedFiles: me.editedFiles,
    };
    if (me.parentHost)
        p.parentHost = me.parentHost;
    if (kind === 'waiting' && me.waitingWhat)
        p.waitingWhat = me.waitingWhat;
    if (me.background)
        p.background = me.background;
    return p;
}
function publish($) {
    return __awaiter(this, void 0, void 0, function () {
        var now, cwd, _a, _b, _c, _d, _e, mine_1, _f, _g, _h, _j, _k, _l;
        var _m;
        return __generator(this, function (_o) {
            switch (_o.label) {
                case 0:
                    if (!me.id)
                        return [2 /*return*/];
                    _o.label = 1;
                case 1:
                    _o.trys.push([1, 11, , 12]);
                    return [4 /*yield*/, $.clock.now()];
                case 2:
                    now = _o.sent();
                    _a = String;
                    return [4 /*yield*/, $.session.cwd()];
                case 3:
                    cwd = _a.apply(void 0, [_o.sent()]).replace(/\\/g, '/');
                    if (!(cwd !== me.cwd)) return [3 /*break*/, 6];
                    me.cwd = cwd;
                    _b = me;
                    return [4 /*yield*/, rootOf($, cwd)];
                case 4:
                    _b.root = _o.sent();
                    _c = me;
                    _d = fleetcore_1.sessionLabel;
                    _e = [cwd];
                    return [4 /*yield*/, $.session.repo().catch(function () { return null; })];
                case 5:
                    _c.label = _d.apply(void 0, _e.concat([(_m = (_o.sent())) === null || _m === void 0 ? void 0 : _m.name, (0, i18n_1.getLang)()]));
                    _o.label = 6;
                case 6:
                    _f = snapshot;
                    _g = [now];
                    _h = String;
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.assunto)];
                case 7:
                    mine_1 = _f.apply(void 0, _g.concat([_h.apply(void 0, [_o.sent()])]));
                    _k = (_j = $.fs).write;
                    return [4 /*yield*/, fleetDir($)];
                case 8: return [4 /*yield*/, _k.apply(_j, [(_o.sent()) + '/' + me.id + '.json', JSON.stringify(mine_1)])];
                case 9:
                    _o.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.peers, function (all) { return __spreadArray(__spreadArray([], all.filter(function (p) { return p.id !== me.id; }), true), [mine_1], false); })];
                case 10:
                    _o.sent();
                    $.ui.invalidate('ui.render');
                    return [3 /*break*/, 12];
                case 11:
                    _l = _o.sent();
                    return [3 /*break*/, 12];
                case 12: return [2 /*return*/];
            }
        });
    });
}
// Lê os arquivos das outras sessões; esvazia os de sessões sem sinal há mais de 24 h ($.fs não apaga).
// Arquivo meio escrito mantém o par anterior; o atom só muda quando o conteúdo mudou (a band não redesenha à toa).
function sweep($) {
    return __awaiter(this, void 0, void 0, function () {
        var dir, now, entries, _a, prev, found_1, _loop_1, _i, entries_1, entry, _b, _c, _d, _e, _f, _g, byId, _h;
        var _j;
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0:
                    _k.trys.push([0, 18, , 19]);
                    return [4 /*yield*/, fleetDir($)];
                case 1:
                    dir = _k.sent();
                    return [4 /*yield*/, $.clock.now()];
                case 2:
                    now = _k.sent();
                    entries = [];
                    _k.label = 3;
                case 3:
                    _k.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, $.fs.list(dir)];
                case 4:
                    entries = _k.sent();
                    return [3 /*break*/, 6];
                case 5:
                    _a = _k.sent();
                    entries = [];
                    return [3 /*break*/, 6];
                case 6: return [4 /*yield*/, (0, claude_code_1.read)($, exports.peers)];
                case 7:
                    prev = (_k.sent());
                    found_1 = [];
                    _loop_1 = function (entry) {
                        var name_1, id, peer, _l, _m, _o, was;
                        return __generator(this, function (_p) {
                            switch (_p.label) {
                                case 0:
                                    name_1 = String(entry.name);
                                    if (entry.kind !== 'file' || !name_1.endsWith('.json'))
                                        return [2 /*return*/, "continue"];
                                    id = name_1.slice(0, -'.json'.length);
                                    if (id === me.id)
                                        return [2 /*return*/, "continue"];
                                    peer = null;
                                    if (!(entry.size !== 0)) return [3 /*break*/, 4];
                                    _p.label = 1;
                                case 1:
                                    _p.trys.push([1, 3, , 4]);
                                    _l = fleetcore_1.parsePeer;
                                    _m = String;
                                    return [4 /*yield*/, $.fs.read(dir + '/' + name_1)];
                                case 2:
                                    peer = _l.apply(void 0, [_m.apply(void 0, [_p.sent()])]);
                                    return [3 /*break*/, 4];
                                case 3:
                                    _o = _p.sent();
                                    peer = null;
                                    return [3 /*break*/, 4];
                                case 4:
                                    if (!peer) {
                                        was = prev.find(function (p) { return p.id === id; });
                                        if (was && now - was.updatedAt <= fleetcore_1.TODAY_MS)
                                            found_1.push(was);
                                        return [2 /*return*/, "continue"];
                                    }
                                    if (peer.id === me.id)
                                        return [2 /*return*/, "continue"];
                                    if (!(now - peer.updatedAt > fleetcore_1.TODAY_MS)) return [3 /*break*/, 6];
                                    return [4 /*yield*/, $.fs.write(dir + '/' + name_1, '').catch(function () { return undefined; })];
                                case 5:
                                    _p.sent();
                                    return [2 /*return*/, "continue"];
                                case 6:
                                    found_1.push(peer);
                                    return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, entries_1 = entries;
                    _k.label = 8;
                case 8:
                    if (!(_i < entries_1.length)) return [3 /*break*/, 11];
                    entry = entries_1[_i];
                    return [5 /*yield**/, _loop_1(entry)];
                case 9:
                    _k.sent();
                    _k.label = 10;
                case 10:
                    _i++;
                    return [3 /*break*/, 8];
                case 11:
                    if (!me.id) return [3 /*break*/, 15];
                    _c = (_b = found_1).push;
                    if (!((_j = prev.find(function (p) { return p.id === me.id; })) !== null && _j !== void 0)) return [3 /*break*/, 12];
                    _d = _j;
                    return [3 /*break*/, 14];
                case 12:
                    _e = snapshot;
                    _f = [now];
                    _g = String;
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.assunto)];
                case 13:
                    _d = _e.apply(void 0, _f.concat([_g.apply(void 0, [_k.sent()])]));
                    _k.label = 14;
                case 14:
                    _c.apply(_b, [_d]);
                    _k.label = 15;
                case 15:
                    byId = function (a, b) { return a.id.localeCompare(b.id); };
                    found_1.sort(byId);
                    if (!(JSON.stringify(found_1) !== JSON.stringify(__spreadArray([], prev, true).sort(byId)))) return [3 /*break*/, 17];
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.peers, function () { return found_1; })];
                case 16:
                    _k.sent();
                    _k.label = 17;
                case 17:
                    sweeps += 1;
                    if (sweeps % LINKS_EVERY === 1)
                        void loadLinks($);
                    return [3 /*break*/, 19];
                case 18:
                    _h = _k.sent();
                    return [3 /*break*/, 19];
                case 19: return [2 /*return*/];
            }
        });
    });
}
// Espera `p` por no máximo `ms`: o MCP do Desktop pode demorar e nenhum hook pode ficar preso nele.
function timed($, p, ms) {
    return new Promise(function (resolve, reject) {
        var timer = $.clock.after(ms, function () { return reject(new Error((0, i18n_1.tr)((0, i18n_1.getLang)(), 'desk.timeout'))); });
        p.then(function (v) { var _a; (_a = timer === null || timer === void 0 ? void 0 : timer.cancel) === null || _a === void 0 ? void 0 : _a.call(timer); resolve(v); }, function (err) { var _a; (_a = timer === null || timer === void 0 ? void 0 : timer.cancel) === null || _a === void 0 ? void 0 : _a.call(timer); reject(err); });
    });
}
// Uma ferramenta ccd do Desktop pelo MCP da sessão; o resultado vem em JSON. Nunca espere isto dentro de
// session.start, command.run ou ui.press: use `void` (as funções que chamam já tratam o erro).
function ccd($, server, tool, args) {
    return __awaiter(this, void 0, void 0, function () {
        var out, text;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, timed($, Promise.resolve().then(function () { return $.mcp.call(server, tool, args); }), MCP_MS)];
                case 1:
                    out = _b.sent();
                    text = ((_a = out === null || out === void 0 ? void 0 : out.content) !== null && _a !== void 0 ? _a : []).map(function (block) { var _a; return ((block === null || block === void 0 ? void 0 : block.type) === 'text' ? String((_a = block.text) !== null && _a !== void 0 ? _a : '') : ''); }).join('');
                    if (out === null || out === void 0 ? void 0 : out.isError)
                        throw new Error(text.slice(0, 200));
                    return [2 /*return*/, JSON.parse(text)];
            }
        });
    });
}
// Mãe (cadeia de pais do Desktop), títulos, links e sessões antigas. Sem as ferramentas do Desktop
// (terminal, SSH) tudo falha em silêncio e a band usa só os arquivos da frota.
function loadLinks($) {
    return __awaiter(this, void 0, void 0, function () {
        var self_1, rows, learned, parent_1, changed, titles_1, urls_1, _i, _a, r, old_1, _b, _c, _d;
        var _e, _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    if (linksBusy)
                        return [2 /*return*/];
                    linksBusy = true;
                    _h.label = 1;
                case 1:
                    _h.trys.push([1, 8, 10, 11]);
                    return [4 /*yield*/, ccd($, 'ccd_session_mgmt', 'get_session', { session_id: 'self' })];
                case 2:
                    self_1 = (_h.sent());
                    return [4 /*yield*/, ccd($, 'ccd_session_mgmt', 'list_sessions', { limit: 200 })];
                case 3:
                    rows = (_h.sent());
                    learned = !me.host && !!(self_1 === null || self_1 === void 0 ? void 0 : self_1.sessionId);
                    if (learned)
                        me.host = String(self_1.sessionId);
                    parent_1 = String((_f = (_e = self_1 === null || self_1 === void 0 ? void 0 : self_1.parentSessionId) !== null && _e !== void 0 ? _e : self_1 === null || self_1 === void 0 ? void 0 : self_1.startedBy) !== null && _f !== void 0 ? _f : '');
                    changed = ((_g = me.parentHost) !== null && _g !== void 0 ? _g : '') !== parent_1;
                    me.parentHost = parent_1 || undefined;
                    titles_1 = {};
                    urls_1 = {};
                    for (_i = 0, _a = __spreadArray([self_1], rows, true); _i < _a.length; _i++) {
                        r = _a[_i];
                        if (typeof (r === null || r === void 0 ? void 0 : r.sessionId) !== 'string')
                            continue;
                        if (r.title)
                            titles_1[r.sessionId] = String(r.title);
                        if (r.link)
                            urls_1[r.sessionId] = String(r.link);
                    }
                    _b = fleetcore_1.archivable;
                    _c = [rows];
                    return [4 /*yield*/, $.clock.now()];
                case 4:
                    old_1 = _b.apply(void 0, _c.concat([_h.sent(), me.host])).map(function (r) { var _a; return ({ host: r.sessionId, title: String((_a = r.title) !== null && _a !== void 0 ? _a : '') }); });
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.links, function () { return ({ ok: true, titles: titles_1, links: urls_1, old: old_1 }); })];
                case 5:
                    _h.sent();
                    if (!(changed || learned)) return [3 /*break*/, 7];
                    return [4 /*yield*/, publish($)];
                case 6:
                    _h.sent();
                    _h.label = 7;
                case 7: return [3 /*break*/, 11];
                case 8:
                    _d = _h.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.links, function (was) { return (__assign(__assign({}, was), { ok: false })); }).catch(function () { return undefined; })];
                case 9:
                    _h.sent();
                    return [3 /*break*/, 11];
                case 10:
                    linksBusy = false;
                    return [7 /*endfinally*/];
                case 11: return [2 /*return*/];
            }
        });
    });
}
// Abre outra sessão no app pelo link dela; só `claude:` e `https:` vão ao sistema operacional.
function openSession($, host) {
    return __awaiter(this, void 0, void 0, function () {
        var known, _a, safe, link, _i, _b, argv, out;
        var _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    _a = String;
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.links)];
                case 1:
                    known = _a.apply(void 0, [(_c = (_d.sent()).links[host]) !== null && _c !== void 0 ? _c : '']);
                    safe = /^(claude|https):/i.test(known) ? known : '';
                    link = safe || 'claude://claude.ai/epitaxy/' + encodeURIComponent(host);
                    _i = 0, _b = [['rundll32', 'url.dll,FileProtocolHandler', link], ['open', link], ['xdg-open', link]];
                    _d.label = 2;
                case 2:
                    if (!(_i < _b.length)) return [3 /*break*/, 5];
                    argv = _b[_i];
                    return [4 /*yield*/, $.process.run(argv, { timeoutMs: 8000 }).catch(function () { return undefined; })];
                case 3:
                    out = _d.sent();
                    if ((out === null || out === void 0 ? void 0 : out.exitCode) === 0)
                        return [2 /*return*/];
                    _d.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5: return [2 /*return*/];
            }
        });
    });
}
// Passo de confirmar: guarda os ids listados agora; só esses serão arquivados.
function askArchive($) {
    return __awaiter(this, void 0, void 0, function () {
        var ids;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, exports.links)];
                case 1:
                    ids = (_a.sent()).old.map(function (o) { return o.host; });
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.arquivarIds, function () { return ids; })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.confirma, function () { return ids.length > 0; })];
                case 3:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// Cancelar, ou depois de arquivar: sem confirmação pendente.
function clearArchive($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.update)($, exports.confirma, function () { return false; })];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.arquivarIds, function () { return []; })];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// "arquivar" sem confirmação pendente que combine não faz nada; com ela, arquiva sem esperar o Desktop.
function confirmArchive($) {
    return __awaiter(this, void 0, void 0, function () {
        var ids;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, exports.arquivarIds)];
                case 1:
                    ids = (_a.sent());
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.confirma)];
                case 2:
                    if ((_a.sent()) !== true || ids.length === 0)
                        return [2 /*return*/];
                    return [4 /*yield*/, clearArchive($)];
                case 3:
                    _a.sent();
                    void archiveOld($, ids);
                    return [2 /*return*/];
            }
        });
    });
}
// Arquiva pelo Desktop exatamente as `ids` do passo de confirmar. A lista é lida de novo agora só para
// tirar quem deixou de ser elegível (pinada, rodando, esta sessão); o app ainda recusa a que está aberta.
function archiveOld($, ids) {
    return __awaiter(this, void 0, void 0, function () {
        var rows, ok_1, _a, _b, _c, list, done, _i, list_1, id, _d, error_1;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _e.trys.push([0, 9, , 10]);
                    return [4 /*yield*/, ccd($, 'ccd_session_mgmt', 'list_sessions', { limit: 200 })];
                case 1:
                    rows = (_e.sent());
                    _a = Set.bind;
                    _b = fleetcore_1.archivable;
                    _c = [rows];
                    return [4 /*yield*/, $.clock.now()];
                case 2:
                    ok_1 = new (_a.apply(Set, [void 0, _b.apply(void 0, _c.concat([_e.sent(), me.host])).map(function (r) { return r.sessionId; })]))();
                    list = ids.filter(function (id) { return ok_1.has(id); });
                    done = 0;
                    _i = 0, list_1 = list;
                    _e.label = 3;
                case 3:
                    if (!(_i < list_1.length)) return [3 /*break*/, 8];
                    id = list_1[_i];
                    _e.label = 4;
                case 4:
                    _e.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, ccd($, 'ccd_session_mgmt', 'archive_session', { session_id: id, reason: (0, i18n_1.tr)((0, i18n_1.getLang)(), 'arch.reason') })];
                case 5:
                    _e.sent();
                    done++;
                    return [3 /*break*/, 7];
                case 6:
                    _d = _e.sent();
                    return [3 /*break*/, 7];
                case 7:
                    _i++;
                    return [3 /*break*/, 3];
                case 8:
                    $.ui.toast((0, i18n_1.tr)((0, i18n_1.getLang)(), 'arch.done', { done: done, n: ids.length }));
                    return [3 /*break*/, 10];
                case 9:
                    error_1 = _e.sent();
                    $.ui.toast((0, i18n_1.tr)((0, i18n_1.getLang)(), 'arch.fail', { err: String(error_1).slice(0, 120) }));
                    return [3 /*break*/, 10];
                case 10:
                    void loadLinks($);
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/];
            }
        });
    });
}
function togglePanel($) {
    return __awaiter(this, void 0, void 0, function () {
        var open;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, exports.painel)];
                case 1:
                    open = !(_a.sent());
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.painel, function () { return open; })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, clearArchive($)];
                case 3:
                    _a.sent();
                    if (open) {
                        void sweep($);
                        void loadLinks($);
                    }
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/];
            }
        });
    });
}
var topicKey = function () { return 'assunto:' + me.id; };
// Assunto da sessão: um rascunho no primeiro pedido e, ao fim de cada turno respondido, o que ela faz
// de fato. Nunca bloqueia: quem chama usa `void retopic(...)`.
function retopic($_1, asked_1) {
    return __awaiter(this, arguments, void 0, function ($, asked, did) {
        var before, _a, r, next_1, _b;
        if (did === void 0) { did = ''; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (topicBusy)
                        return [2 /*return*/];
                    topicBusy = true;
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 8, 9, 10]);
                    _a = String;
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.assunto)];
                case 2:
                    before = _a.apply(void 0, [_c.sent()]);
                    return [4 /*yield*/, $.model.complete({ model: 'haiku', effort: 'low', maxTokens: 30, prompt: (0, topic_1.topicPrompt)(before, asked, did, (0, i18n_1.getLang)()), timeoutMs: 8000 })];
                case 3:
                    r = _c.sent();
                    next_1 = before;
                    if (r.isAnswered)
                        next_1 = (0, topic_1.cleanTopic)(String(r.text)) || before;
                    else if (!before)
                        next_1 = (0, topic_1.cleanTopic)(asked.split(/\s+/).slice(0, 4).join(' '));
                    if (!(next_1 && next_1 !== before)) return [3 /*break*/, 7];
                    return [4 /*yield*/, $.store.set(topicKey(), next_1)];
                case 4:
                    _c.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.assunto, function () { return next_1; })];
                case 5:
                    _c.sent();
                    return [4 /*yield*/, publish($)];
                case 6:
                    _c.sent();
                    _c.label = 7;
                case 7: return [3 /*break*/, 10];
                case 8:
                    _b = _c.sent();
                    return [3 /*break*/, 10];
                case 9:
                    topicBusy = false;
                    return [7 /*endfinally*/];
                case 10: return [2 /*return*/];
            }
        });
    });
}
// Depois de um turno respondido: pedido e resposta vêm das mensagens da sessão.
function retopicFromSession($) {
    return __awaiter(this, void 0, void 0, function () {
        var rows, asked, last, did, _a;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    _d.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, $.session.messages()];
                case 1:
                    rows = _d.sent();
                    asked = (_c = (_b = __spreadArray([], rows, true).reverse().find(function (m) { return m.role === 'user' && String(m.text).trim() && !String(m.text).trim().startsWith('/'); })) === null || _b === void 0 ? void 0 : _b.text) !== null && _c !== void 0 ? _c : '';
                    last = rows.at(-1);
                    did = (last === null || last === void 0 ? void 0 : last.role) === 'assistant' ? String(last.text) : '';
                    if (asked || did)
                        void retopic($, String(asked), did);
                    return [3 /*break*/, 3];
                case 2:
                    _a = _d.sent();
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
// Mudanças de estado desta sessão. Todas publicam sem esperar e nunca lançam.
function set($, patch) {
    Object.assign(me, patch);
    void publish($).catch(function () { return undefined; });
}
var touch = function () { return void (me.lastEventAt = Date.now()); };
exports.touch = touch;
// Agente ou comando ainda rodando em segundo plano; despertador marcado não conta, porque até ele tocar nada roda.
var hasBackground = function () { var _a, _b; return Boolean(((_a = me.background) === null || _a === void 0 ? void 0 : _a.agents) || ((_b = me.background) === null || _b === void 0 ? void 0 : _b.shells)); };
exports.hasBackground = hasBackground;
function fleetPrompt($) {
    if (me.base === 'review' || me.askedAtEnd)
        set($, { base: 'idle', waitingWhat: undefined, askedAtEnd: false });
}
function fleetWorking($) {
    me.turnSeq += 1;
    set($, { base: 'working', waitingWhat: undefined, askedAtEnd: false, background: undefined, editedFiles: 0, turnStartAt: Date.now(), lastEventAt: Date.now() });
}
function fleetWaiting($, what) {
    set($, { base: 'waiting', waitingWhat: what, lastEventAt: Date.now() });
}
function fleetResume($) {
    if (me.base === 'waiting')
        set($, { base: 'working', waitingWhat: undefined, lastEventAt: Date.now() });
}
// Fim de turno da conversa principal: com arquivos editados e resposta, fica pronta para revisar até o próximo pedido;
// resposta que termina em pergunta espera você até o próximo pedido.
function fleetDone($, edited, isAnswer, asked) {
    if (asked === void 0) { asked = false; }
    set($, {
        base: asked ? 'waiting' : edited > 0 && isAnswer ? 'review' : 'idle',
        waitingWhat: asked ? 'responder pergunta' : undefined,
        askedAtEnd: asked,
        editedFiles: edited,
        lastTurnAt: Date.now(),
    });
    void refreshAgents($);
}
// O classic.Stop pode nem chegar: um plugin de segurança de tier acima o desvia dos plugins comuns
// (visto em 2026-11-15). Os agentes em segundo plano vêm também de $.agent.list, no fim do turno e a
// cada batimento enquanto houver algum. Comandos e despertadores ainda dependem do classic.Stop.
function refreshAgents($) {
    return __awaiter(this, void 0, void 0, function () {
        var list, agents, prev, shells, background, _a;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, $.agent.list()];
                case 1:
                    list = (_c.sent());
                    agents = list.filter(function (a) { return a.status === 'pending' || a.status === 'running' || a.status === 'waiting'; }).length;
                    prev = me.background;
                    shells = (_b = prev === null || prev === void 0 ? void 0 : prev.shells) !== null && _b !== void 0 ? _b : 0;
                    background = agents || shells || (prev === null || prev === void 0 ? void 0 : prev.wakeAt) !== undefined ? __assign(__assign({}, prev), { agents: agents, shells: shells }) : undefined;
                    if (JSON.stringify(background) !== JSON.stringify(prev))
                        set($, { background: background });
                    return [3 /*break*/, 3];
                case 2:
                    _a = _c.sent();
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function beat($) {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!((_a = me.background) === null || _a === void 0 ? void 0 : _a.agents)) return [3 /*break*/, 2];
                    return [4 /*yield*/, refreshAgents($)];
                case 1:
                    _b.sent();
                    _b.label = 2;
                case 2: return [4 /*yield*/, publish($)];
                case 3:
                    _b.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// Turno que respondeu e fez commits conta como "pronta para revisar" mesmo sem arquivo editado
// (commit por git na ferramenta de comando). Em segundo plano, com um comando git curto.
function fleetCommits($, isAnswer) {
    return __awaiter(this, void 0, void 0, function () {
        var seq, since, iso, out, n, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    seq = me.turnSeq;
                    since = me.turnStartAt;
                    if (!isAnswer || !since || !me.cwd)
                        return [2 /*return*/];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    iso = new Date(since).toISOString().slice(0, 19) + 'Z';
                    return [4 /*yield*/, $.process.run(['git', 'rev-list', '--count', '--since=' + iso, 'HEAD'], { cwd: me.cwd, timeoutMs: 5000 })];
                case 2:
                    out = _b.sent();
                    n = out.exitCode === 0 ? Number(String(out.stdout).trim()) || 0 : 0;
                    if (n > 0 && me.turnSeq === seq && me.base === 'idle')
                        set($, { base: 'review' });
                    return [3 /*break*/, 4];
                case 3:
                    _a = _b.sent();
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
// classic.Stop: o que continua em segundo plano (agentes, comandos e despertadores).
function fleetStop($, e) {
    set($, { background: (0, fleetcore_1.backgroundOf)(e.background_tasks, e.session_crons, Date.now()) });
}
// Começa a frota: identidade, primeiro batimento e os relógios. Idempotente; só session.start (e attach) chamam.
function startFleet($) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b, _c, _d, _e, _f, _g, saved_1, _h;
        var _j;
        return __generator(this, function (_k) {
            switch (_k.label) {
                case 0:
                    if (me.id || isStarting)
                        return [2 /*return*/];
                    isStarting = true;
                    _k.label = 1;
                case 1:
                    _k.trys.push([1, 10, 11, 12]);
                    _a = me;
                    _b = String;
                    return [4 /*yield*/, $.session.id()];
                case 2:
                    _a.id = _b.apply(void 0, [_k.sent()]);
                    _c = me;
                    _d = String;
                    return [4 /*yield*/, $.env.get('CLAUDE_CODE_HOST_SESSION_ID')];
                case 3:
                    _c.host = _d.apply(void 0, [(_j = (_k.sent())) !== null && _j !== void 0 ? _j : '']);
                    _e = me;
                    _f = me;
                    _g = me;
                    return [4 /*yield*/, $.clock.now()];
                case 4:
                    _e.startedAt = _f.lastTurnAt = _g.lastEventAt = _k.sent();
                    return [4 /*yield*/, $.store.get(topicKey())];
                case 5:
                    saved_1 = (_k.sent());
                    if (!saved_1) return [3 /*break*/, 7];
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.assunto, function () { return saved_1; })];
                case 6:
                    _k.sent();
                    _k.label = 7;
                case 7: return [4 /*yield*/, publish($)];
                case 8:
                    _k.sent();
                    return [4 /*yield*/, sweep($)];
                case 9:
                    _k.sent();
                    timers.forEach(function (t) { return t.cancel(); });
                    timers = [$.clock.every(HEARTBEAT_MS, function () { return void beat($); }), $.clock.every(SWEEP_MS, function () { return void sweep($); })];
                    return [3 /*break*/, 12];
                case 10:
                    _h = _k.sent();
                    me.id = '';
                    return [3 /*break*/, 12];
                case 11:
                    isStarting = false;
                    return [7 /*endfinally*/];
                case 12: return [2 /*return*/];
            }
        });
    });
}
