"use strict";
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
exports.sessionToneHex = exports.colorKey = exports.COLOR_CHOICES = exports.FALLBACK_HUES = void 0;
exports.parseConfig = parseConfig;
exports.hexToOklch = hexToOklch;
exports.parseColorArg = parseColorArg;
exports.projectHue = projectHue;
exports.areaFor = areaFor;
exports.sessionTone = sessionTone;
exports.relPath = relPath;
// Lógica pura da cor por projeto (v0.4): configuração, matiz, áreas e tom por sessão. Sem fs, sem `$`.
var color_1 = require("./color");
var i18n_1 = require("./i18n");
var HEX = /^#[0-9a-fA-F]{6}$/;
var isObj = function (v) { return typeof v === 'object' && v !== null && !Array.isArray(v); };
/** Valida `.claude/skim-it.json` com rigor; nunca lança. Com qualquer erro, config é null. */
function parseConfig(json, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var errors = [];
    var raw;
    try {
        raw = JSON.parse(json);
    }
    catch (e) {
        return { config: null, errors: [(0, i18n_1.tr)(lang, 'cfg.badJson', { msg: e.message })] };
    }
    if (!isObj(raw))
        return { config: null, errors: [(0, i18n_1.tr)(lang, 'cfg.root')] };
    for (var _i = 0, _a = Object.keys(raw); _i < _a.length; _i++) {
        var k = _a[_i];
        if (!['tipo', 'marca', 'areas'].includes(k))
            errors.push((0, i18n_1.tr)(lang, 'cfg.unknownKey', { k: k }));
    }
    if (raw.tipo !== 'projeto' && raw.tipo !== 'espaço')
        errors.push((0, i18n_1.tr)(lang, 'cfg.tipo'));
    var marca;
    if (raw.marca !== undefined) {
        if (!isObj(raw.marca))
            errors.push((0, i18n_1.tr)(lang, 'cfg.marcaObj'));
        else {
            for (var _b = 0, _c = Object.keys(raw.marca); _b < _c.length; _b++) {
                var k = _c[_b];
                if (!['primaria', 'secundaria', 'neutra'].includes(k))
                    errors.push((0, i18n_1.tr)(lang, 'cfg.marcaKey', { k: k }));
            }
            for (var _d = 0, _e = ['primaria', 'secundaria', 'neutra']; _d < _e.length; _d++) {
                var k = _e[_d];
                var v = raw.marca[k];
                if (v !== undefined && !(typeof v === 'string' && HEX.test(v)))
                    errors.push((0, i18n_1.tr)(lang, 'cfg.marcaHex', { k: k }));
            }
            if (raw.marca.primaria === undefined)
                errors.push((0, i18n_1.tr)(lang, 'cfg.marcaReq'));
            else
                marca = raw.marca;
        }
    }
    var areas;
    if (raw.areas !== undefined) {
        if (!Array.isArray(raw.areas))
            errors.push((0, i18n_1.tr)(lang, 'cfg.areasList'));
        else {
            areas = [];
            raw.areas.forEach(function (a, i) {
                if (!isObj(a))
                    return void errors.push((0, i18n_1.tr)(lang, 'cfg.areaObj', { i: i }));
                for (var _i = 0, _a = Object.keys(a); _i < _a.length; _i++) {
                    var k = _a[_i];
                    if (k !== 'caminho' && k !== 'intensidade')
                        errors.push((0, i18n_1.tr)(lang, 'cfg.areaKey', { i: i, k: k }));
                }
                if (typeof a.caminho !== 'string' || !a.caminho)
                    errors.push((0, i18n_1.tr)(lang, 'cfg.areaPath', { i: i }));
                else if (a.intensidade !== 'vibrante' && a.intensidade !== 'denso')
                    errors.push((0, i18n_1.tr)(lang, 'cfg.areaInt', { i: i }));
                else
                    areas.push({ caminho: a.caminho, intensidade: a.intensidade });
            });
        }
    }
    if (errors.length)
        return { config: null, errors: errors };
    var config = { tipo: raw.tipo };
    if (marca)
        config.marca = marca;
    if (areas)
        config.areas = areas;
    return { config: config, errors: errors };
}
/** Inverso de color.ts: hex sRGB para OKLCH (H em graus, 0 a 360). */
function hexToOklch(hex) {
    var _a = [1, 3, 5].map(function (i) {
        var x = parseInt(hex.slice(i, i + 2), 16) / 255;
        return x <= 0.04045 ? x / 12.92 : Math.pow(((x + 0.055) / 1.055), 2.4);
    }), r = _a[0], g = _a[1], b = _a[2];
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    var L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    var A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    var B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { L: L, C: Math.hypot(A, B), H: (((Math.atan2(B, A) * 180) / Math.PI) % 360 + 360) % 360 };
}
/**
 * Matizes de reserva, de 20 em 20 graus, de ciano a rosa-magenta: dos azuis aos roxos o par
 * azul-laranja continua legível para daltônicos, e fica 35 graus ou mais longe de vermelho (~29),
 * âmbar (~85) e verde (~142), que são só de erro, aviso e sucesso.
 */
exports.FALLBACK_HUES = [190, 210, 230, 250, 270, 290, 310, 330, 350];
/** Cores de escolha rápida do cartão: os matizes de reserva; o nome de cada uma é a chave `cor.<matiz>` do i18n. */
exports.COLOR_CHOICES = exports.FALLBACK_HUES;
/** Chave, no store do plugin, da cor que a pessoa escolheu para um projeto (um número de 0 a 360, ou 'auto'). Só dela: nenhum arquivo muda. */
var colorKey = function (root) { return 'cor:' + root; };
exports.colorKey = colorKey;
var plain = function (s) { return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/[\s_]+/g, '-'); };
/** Lê o que a pessoa escolheu: nome da paleta (nas duas línguas), #rrggbb, #rgb ou auto (hue null limpa a escolha). */
function parseColorArg(arg, lang) {
    var v = plain(arg);
    if (['auto', 'automatica', 'automatico', 'automatic'].includes(v))
        return { hue: null, label: (0, i18n_1.tr)(lang, 'cor.auto') };
    var hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(v);
    if (hex) {
        var h = hex[1];
        var full = '#' + (h.length === 3 ? __spreadArray([], h, true).map(function (c) { return c + c; }).join('') : h);
        var _a = hexToOklch(full), C = _a.C, H = _a.H;
        // Cinza não tem matiz: o motor de cor só usa o matiz, então não há o que escolher.
        if (C < 0.025)
            return { error: (0, i18n_1.tr)(lang, 'cor.gray', { v: full }) };
        return { hue: Math.round(H) % 360, label: full };
    }
    for (var _i = 0, COLOR_CHOICES_1 = exports.COLOR_CHOICES; _i < COLOR_CHOICES_1.length; _i++) {
        var h = COLOR_CHOICES_1[_i];
        for (var _b = 0, _c = ['pt', 'en']; _b < _c.length; _b++) {
            var l = _c[_b];
            if (plain((0, i18n_1.tr)(l, ('cor.' + h))) === v)
                return { hue: h, label: (0, i18n_1.tr)(lang, ('cor.' + h)) };
        }
    }
    return { error: (0, i18n_1.tr)(lang, 'cor.unknown', { v: arg }) };
}
function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++)
        h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
}
/** Matiz do projeto: marca do arquivo, senão hash estável da raiz. */
function projectHue(config, fallbackKey) {
    var _a;
    if ((_a = config === null || config === void 0 ? void 0 : config.marca) === null || _a === void 0 ? void 0 : _a.primaria)
        return hexToOklch(config.marca.primaria).H;
    return exports.FALLBACK_HUES[hash(fallbackKey) % exports.FALLBACK_HUES.length];
}
function globToRegex(glob) {
    var g = glob.replace(/\\/g, '/').replace(/^\.\//, '');
    if (g.endsWith('/'))
        g += '**';
    var re = '';
    for (var i = 0; i < g.length; i++) {
        var c = g[i];
        if (c === '*' && g[i + 1] === '*') {
            if (g[i + 2] === '/')
                (re += '(?:.*/)?'), (i += 2);
            else
                (re += '.*'), i++;
        }
        else if (c === '*')
            re += '[^/]*';
        else if (c === '?')
            re += '[^/]';
        else
            re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
    return new RegExp('^' + re + '$');
}
/** Primeira área cujo glob casa com o caminho relativo à raiz do projeto. */
function areaFor(config, relativePath) {
    var _a;
    var p = relativePath.replace(/\\/g, '/').replace(/^\.\//, '');
    return (_a = config === null || config === void 0 ? void 0 : config.areas) === null || _a === void 0 ? void 0 : _a.find(function (a) { return globToRegex(a.caminho).test(p); });
}
/**
 * Tons de luminosidade (OKLCH) das sessões de um projeto: até 4, separados por mais de 12 pontos;
 * passando de 4 repetem (o rótulo distingue). Combine com o matiz do projeto via oklchFit.
 */
function sessionTone(index, total) {
    var n = Math.max(1, Math.min(4, total));
    var i = ((index % n) + n) % n;
    return { L: n === 1 ? 0.7 : 0.5 + (0.38 * i) / (n - 1), C: 0.14 };
}
var sessionToneHex = function (hue, index, total) {
    var t = sessionTone(index, total);
    return (0, color_1.oklchFit)(t.L, t.C, hue);
};
exports.sessionToneHex = sessionToneHex;
/** Caminho relativo à raiz (barras normais); '' na própria raiz; null fora dela. Unidade do Windows sem diferenciar maiúsculas. */
function relPath(root, p) {
    var cut = function (s) { return s.replace(/\\/g, '/').replace(/\/+$/, ''); };
    var r = cut(root);
    var q = cut(p);
    var win = /^[a-z]:/i.test(r);
    var _a = win ? [r.toLowerCase(), q.toLowerCase()] : [r, q], a = _a[0], b = _a[1];
    if (a === b)
        return '';
    return b.startsWith(a + '/') ? q.slice(r.length + 1) : null;
}
