"use strict";
// Lógica pura da linha de trabalho (v0.2), sem `$`: o que um turno fez, como resumir e como achar o
// dono de uma linha da conversa. Testada em scripts/check-worklog.mjs.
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
exports.textKey = exports.KEY_CAP = exports.DENSITIES = void 0;
exports.norm = norm;
exports.duration = duration;
exports.summaryText = summaryText;
exports.failureText = failureText;
exports.gist = gist;
exports.editedFile = editedFile;
exports.newLive = newLive;
exports.finish = finish;
exports.keepLast = keepLast;
exports.owner = owner;
exports.isFirstKey = isFirstKey;
exports.groupCounts = groupCounts;
var i18n_1 = require("./i18n");
exports.DENSITIES = ['compacto', 'equilibrado', 'detalhado'];
var KEEP_TURNS = 60;
var KEEP_LOG = 80;
// Trecho mínimo para casar um bloco que o app quebrou em vários.
var MIN_FRAGMENT = 24;
function norm(text) {
    return text.replace(/\s+/g, ' ').trim().slice(0, 4000);
}
// O item de texto guarda no máximo 300 caracteres normalizados: o turno vive no atom e cresce com cada narração.
exports.KEY_CAP = 300;
var textKey = function (text) { return 't:' + norm(text).slice(0, exports.KEY_CAP); };
exports.textKey = textKey;
function duration(ms) {
    var s = Math.max(1, Math.round(ms / 1000));
    if (s < 60)
        return s + 's';
    var m = Math.floor(s / 60);
    return m < 60 ? m + 'm ' + (s % 60) + 's' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
}
/** "Trabalhou 7m 57s · 54 passos · 3 arquivos" (a falha vai à parte, em vermelho). */
function summaryText(t, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var parts = [(0, i18n_1.tr)(lang, 'work.worked', { time: duration(t.durationMs) }), (0, i18n_1.cnt)(lang, t.steps, 'step')];
    if (t.files > 0)
        parts.push((0, i18n_1.cnt)(lang, t.files, 'file'));
    return parts.join(' · ');
}
function failureText(n, lang) {
    if (lang === void 0) { lang = 'pt'; }
    return (0, i18n_1.cnt)(lang, n, 'failure');
}
/** Resumo de uma linha da entrada de uma ferramenta. */
function gist(input) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var o = (input !== null && input !== void 0 ? input : {});
    var v = (_h = (_g = (_f = (_e = (_d = (_c = (_b = (_a = o.command) !== null && _a !== void 0 ? _a : o.file_path) !== null && _b !== void 0 ? _b : o.path) !== null && _c !== void 0 ? _c : o.pattern) !== null && _d !== void 0 ? _d : o.url) !== null && _e !== void 0 ? _e : o.query) !== null && _f !== void 0 ? _f : o.description) !== null && _g !== void 0 ? _g : o.prompt) !== null && _h !== void 0 ? _h : '';
    var text = String(v).replace(/\s+/g, ' ').trim();
    return text.length > 90 ? text.slice(0, 89) + '…' : text;
}
var EDITS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);
/** O arquivo que uma ferramenta de edição mudou, ou undefined. */
function editedFile(tool, input) {
    var _a;
    if (!EDITS.has(tool))
        return undefined;
    var o = (input !== null && input !== void 0 ? input : {});
    var f = (_a = o.file_path) !== null && _a !== void 0 ? _a : o.notebook_path;
    return typeof f === 'string' && f ? f : undefined;
}
function newLive(id, startedAt, rendered) {
    return { id: id, startedAt: startedAt, steps: 0, failures: 0, items: [], log: [], files: new Set(), blocks: {}, order: [], before: new Set(rendered) };
}
/**
 * Fecha o turno: tira a resposta final dos itens e da lista; um bloco desenhado no turno cujo texto
 * não está na resposta final é narração (trecho da resposta em streaming fica). Sem itens, null.
 */
function finish(live, finalAnswer, durationMs) {
    var _a;
    var final = norm(finalAnswer);
    var items = __spreadArray([], live.items, true);
    var at = items.lastIndexOf((0, exports.textKey)(final));
    if (at >= 0)
        items.splice(at, 1);
    for (var _i = 0, _b = Object.entries(live.blocks); _i < _b.length; _i++) {
        var _c = _b[_i], rid = _c[0], text = _c[1];
        if (text && !final.includes(text))
            items.push('r:' + rid);
    }
    var log = live.log.filter(function (e) { return !(e.kind === 'say' && norm(e.text) === final); }).slice(-KEEP_LOG);
    var first = (_a = live.order.find(function (k) { return items.includes(k); })) !== null && _a !== void 0 ? _a : items[0];
    if (first === undefined)
        return null;
    return { durationMs: durationMs, steps: live.steps, failures: live.failures, files: live.files.size, items: items, first: first, final: final, log: log };
}
function keepLast(all, id, turn) {
    return Object.fromEntries(__spreadArray(__spreadArray([], Object.entries(all).filter(function (_a) {
        var k = _a[0];
        return k !== id;
    }), true), [[id, turn]], false).slice(-KEEP_TURNS));
}
/** O turno terminado que desenhou o item: chave exata, ou texto como trecho de uma narração, nunca da resposta final. */
function owner(turns, key) {
    var _loop_1 = function (id, t) {
        if (t.items.includes(key))
            return { value: [id, t] };
        if (!key.startsWith('t:'))
            return "continue";
        var text = key.slice(2, 2 + exports.KEY_CAP);
        if (text.length < MIN_FRAGMENT || t.final.includes(text))
            return "continue";
        if (t.items.some(function (k) { return k.startsWith('t:') && k.includes(text); }))
            return { value: [id, t] };
    };
    for (var _i = 0, _a = Object.entries(turns); _i < _a.length; _i++) {
        var _b = _a[_i], id = _b[0], t = _b[1];
        var state_1 = _loop_1(id, t);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return null;
}
function isFirstKey(t, key) {
    if (t.first === key)
        return true;
    return t.first.startsWith('t:') && key.startsWith('t:') && t.first.slice(2).startsWith(key.slice(2, 2 + exports.KEY_CAP));
}
/** "Bash ×3 · Edit ×2" para a densidade equilibrada. */
function groupCounts(tools) {
    var _a;
    var counts = new Map();
    for (var _i = 0, tools_1 = tools; _i < tools_1.length; _i++) {
        var t = tools_1[_i];
        counts.set(t, ((_a = counts.get(t)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    return __spreadArray([], counts, true).map(function (_a) {
        var t = _a[0], n = _a[1];
        return (n > 1 ? "".concat(t, " \u00D7").concat(n) : t);
    }).join(' · ');
}
