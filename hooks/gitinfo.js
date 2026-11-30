"use strict";
// Partes puras do Git (portadas do session-hue): leitura de remote, shortstat, CI e a linha de texto da band.
Object.defineProperty(exports, "__esModule", { value: true });
exports.ciMark = void 0;
exports.parseRemote = parseRemote;
exports.parseShortstat = parseShortstat;
exports.ciOf = ciOf;
exports.prText = prText;
exports.changesText = changesText;
exports.gitLine = gitLine;
exports.parseStatus = parseStatus;
exports.parseBranches = parseBranches;
exports.parsePrs = parsePrs;
var i18n_1 = require("./i18n");
// "git@github.com:dono/nome.git" ou "https://github.com/dono/nome" -> "dono/nome"
function parseRemote(url) {
    var _a;
    var match = url.trim().match(/[:/]([^/:]+\/[^/]+?)(?:\.git)?\/?$/);
    return (_a = match === null || match === void 0 ? void 0 : match[1]) !== null && _a !== void 0 ? _a : '';
}
// "3 files changed, 10 insertions(+), 2 deletions(-)"
function parseShortstat(text) {
    var _a, _b, _c, _d, _e, _f;
    return {
        files: Number((_b = (_a = text.match(/(\d+) files? changed/)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : 0),
        add: Number((_d = (_c = text.match(/(\d+) insertion/)) === null || _c === void 0 ? void 0 : _c[1]) !== null && _d !== void 0 ? _d : 0),
        del: Number((_f = (_e = text.match(/(\d+) deletion/)) === null || _e === void 0 ? void 0 : _e[1]) !== null && _f !== void 0 ? _f : 0),
    };
}
var FAILED = ['FAILURE', 'ERROR', 'TIMED_OUT', 'CANCELLED', 'STARTUP_FAILURE', 'ACTION_REQUIRED'];
// Resultado dos checks de um PR (statusCheckRollup do gh): falhou, ainda roda, ou passou.
function ciOf(rollup) {
    if (!Array.isArray(rollup) || rollup.length === 0)
        return '';
    var pending = false;
    for (var _i = 0, rollup_1 = rollup; _i < rollup_1.length; _i++) {
        var item = rollup_1[_i];
        var verdict = String((item === null || item === void 0 ? void 0 : item.conclusion) || (item === null || item === void 0 ? void 0 : item.state) || '').toUpperCase();
        var status_1 = String((item === null || item === void 0 ? void 0 : item.status) || '').toUpperCase();
        if (FAILED.includes(verdict))
            return 'fail';
        if (verdict === '' || ['PENDING', 'EXPECTED'].includes(verdict) || ['IN_PROGRESS', 'QUEUED', 'PENDING', 'WAITING'].includes(status_1))
            pending = true;
    }
    return pending ? 'pending' : 'pass';
}
// "PR #12 rascunho ✓": a pílula do PR (número, estado e resultado dos checks).
function prText(info, lang) {
    if (lang === void 0) { lang = 'pt'; }
    if (!info.pr)
        return '';
    var mark = info.pr.ci === 'pass' ? ' ✓' : info.pr.ci === 'fail' ? ' ✗' : info.pr.ci === 'pending' ? ' ◌' : '';
    var state = info.pr.draft ? ' ' + (0, i18n_1.tr)(lang, 'git.draft') : info.pr.state === 'MERGED' ? ' ' + (0, i18n_1.tr)(lang, 'git.merged') : info.pr.state === 'CLOSED' ? ' ' + (0, i18n_1.tr)(lang, 'git.closed') : '';
    return 'PR #' + info.pr.num + state + mark;
}
// "· 3 alterações · ↑2 ↓1" (vazio sem nada a dizer): o texto secundário da linha Git da band.
function changesText(info, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var parts = [];
    if (info.files > 0)
        parts.push((0, i18n_1.cnt)(lang, info.files, 'change'));
    if (info.ahead || info.behind)
        parts.push('↑' + info.ahead + ' ↓' + info.behind);
    return parts.length ? '· ' + parts.join(' · ') : '';
}
// "branch · PR #12 ✓ · ↑2 ↓1 · 3 arquivos"; partes vazias somem.
function gitLine(info, lang) {
    if (lang === void 0) { lang = 'pt'; }
    if (!info)
        return '';
    var parts = [];
    if (info.branch)
        parts.push(info.branch);
    if (info.pr)
        parts.push(prText(info, lang));
    if (info.ahead || info.behind)
        parts.push('↑' + info.ahead + ' ↓' + info.behind);
    if (info.files > 0)
        parts.push((0, i18n_1.cnt)(lang, info.files, 'file'));
    return parts.join(' · ');
}
// ---- detalhe do painel do Git (puro, testado em scripts/check-git.mjs) ----
/** `git status --porcelain=v1`: "XY caminho" por linha; renomeado mostra o destino. */
function parseStatus(text) {
    return text.split('\n').filter(function (l) { return l.length > 3; }).map(function (l) {
        var raw = l.slice(3);
        var arrow = raw.indexOf(' -> ');
        return { status: l.slice(0, 2).trim() || '?', path: arrow >= 0 ? raw.slice(arrow + 4) : raw };
    });
}
/** `git for-each-ref --format=%(refname:short)%09%(committerdate:relative)%09%(HEAD)`. */
function parseBranches(text) {
    return text.split('\n').filter(Boolean).map(function (l) {
        var _a = l.split('\t'), _b = _a[0], name = _b === void 0 ? '' : _b, _c = _a[1], when = _c === void 0 ? '' : _c, _d = _a[2], head = _d === void 0 ? '' : _d;
        return { name: name, when: when, current: head.trim() === '*' };
    }).filter(function (b) { return b.name; });
}
function prOf(o) {
    var _a, _b, _c, _d;
    if (!o || typeof o.number !== 'number')
        return undefined;
    return {
        num: o.number,
        title: String((_a = o.title) !== null && _a !== void 0 ? _a : ''),
        state: String((_b = o.state) !== null && _b !== void 0 ? _b : ''),
        draft: o.isDraft === true,
        ci: ciOf(o.statusCheckRollup),
        branch: String((_c = o.headRefName) !== null && _c !== void 0 ? _c : ''),
        url: /^https:\/\//.test(String((_d = o.url) !== null && _d !== void 0 ? _d : '')) ? String(o.url) : '',
    };
}
/** `gh pr list --json ...` (lista) ou `gh pr view --json ...` (um): o que não for JSON vira vazio. */
function parsePrs(json) {
    try {
        var v = JSON.parse(json);
        return (Array.isArray(v) ? v : [v]).map(prOf).filter(function (p) { return !!p; });
    }
    catch (_a) {
        return [];
    }
}
/** Marca de CI para texto: ✓ passou, ✗ falhou, ◌ rodando, nada sem checks. */
var ciMark = function (ci) { return (ci === 'pass' ? '✓' : ci === 'fail' ? '✗' : ci === 'pending' ? '◌' : ''); };
exports.ciMark = ciMark;
