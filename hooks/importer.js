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
exports.proposeConfig = proposeConfig;
exports.rootRefusal = rootRefusal;
// Propõe `.claude/skim-it.json` a partir de arquivos que o chamador leu: procura a cor da marca em
// Tailwind, variáveis CSS, tokens JSON, SKILL.md/README e package.json. Puro: não lê disco.
var i18n_1 = require("./i18n");
var project_1 = require("./project");
var HEXRE = '#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b';
var isHex = function (v) { return typeof v === 'string' && new RegExp('^' + HEXRE + '$').test(v); };
var norm = function (h) {
    h = h.toLowerCase();
    return h.length === 4 ? '#' + [1, 2, 3].map(function (i) { return h[i].repeat(2); }).join('') : h;
};
var roleOf = function (name) {
    return /primary|primar|brand|marca/i.test(name) ? 'primaria' : /secondary|secund|accent|destaque/i.test(name) ? 'secundaria' : null;
};
function walk(node, path, out) {
    if (typeof node !== 'object' || node === null)
        return;
    for (var _i = 0, _a = Object.entries(node); _i < _a.length; _i++) {
        var _b = _a[_i], k = _b[0], v = _b[1];
        if ((k === '$value' || k === 'value') && isHex(v))
            out.push({ path: path.join('.'), hex: v });
        else
            walk(v, __spreadArray(__spreadArray([], path, true), [k], false), out);
    }
}
function proposeConfig(files) {
    var _a, _b, _c, _d, _e;
    var cands = [];
    var add = function (f, hex, name, w, role) {
        return cands.push({ hex: norm(hex), score: w, role: role, ev: "".concat(f, ": ").concat(name, " ").concat(norm(hex)) });
    };
    for (var _i = 0, files_1 = files; _i < files_1.length; _i++) {
        var _f = files_1[_i], path = _f.path, text = _f.text;
        var lower = ((_a = path.replace(/\\/g, '/').split('/').pop()) !== null && _a !== void 0 ? _a : path).toLowerCase();
        if (/^tailwind\.config\./.test(lower)) {
            // chave: '#hex' ou chave: { DEFAULT|500: '#hex' }
            var re = new RegExp("['\"]?([\\w-]*(?:primary|brand|secondary|accent)[\\w-]*)['\"]?\\s*:\\s*(?:\\{[^}]*?(?:DEFAULT|500)['\"]?\\s*:\\s*)?['\"](".concat(HEXRE, ")['\"]"), 'gi');
            for (var _g = 0, _h = text.matchAll(re); _g < _h.length; _g++) {
                var m = _h[_g];
                add(path, m[2], m[1], 8 + +/^primary$/i.test(m[1]), (_b = roleOf(m[1])) !== null && _b !== void 0 ? _b : 'secundaria');
            }
        }
        else if (/\.(css|scss|less|pcss)$/.test(lower)) {
            var re = new RegExp("--([\\w-]*(?:primary|brand|accent|secondary)[\\w-]*)\\s*:\\s*(".concat(HEXRE, ")"), 'gi');
            for (var _j = 0, _k = text.matchAll(re); _j < _k.length; _j++) {
                var m = _k[_j];
                add(path, m[2], '--' + m[1], 7 + +/^primary$/i.test(m[1]), (_c = roleOf(m[1])) !== null && _c !== void 0 ? _c : 'secundaria');
            }
        }
        else if (lower === 'package.json') {
            try {
                var b = JSON.parse(text).brand;
                var found = [];
                if (isHex(b))
                    found.push({ path: 'brand', hex: b });
                else if (b && typeof b === 'object')
                    for (var _l = 0, _m = Object.entries(b); _l < _m.length; _l++) {
                        var _o = _m[_l], k = _o[0], v = _o[1];
                        if (isHex(v))
                            found.push({ path: 'brand.' + k, hex: v });
                    }
                for (var _p = 0, found_1 = found; _p < found_1.length; _p++) {
                    var f = found_1[_p];
                    add(path, f.hex, f.path, 9, /secund|accent/i.test(f.path) ? 'secundaria' : 'primaria');
                }
            }
            catch ( /* JSON ruim: sem evidência */_q) { /* JSON ruim: sem evidência */ }
        }
        else if (lower.endsWith('.json')) {
            try {
                var found = [];
                walk(JSON.parse(text), [], found);
                for (var _r = 0, found_2 = found; _r < found_2.length; _r++) {
                    var f = found_2[_r];
                    var r = roleOf(f.path);
                    if (r)
                        add(path, f.hex, f.path, 8, r);
                }
            }
            catch ( /* não é token */_s) { /* não é token */ }
        }
        else if (/\.mdx?$/.test(lower)) {
            for (var _t = 0, _u = text.split('\n'); _t < _u.length; _t++) {
                var line = _u[_t];
                var hex = (_d = line.match(new RegExp(HEXRE))) === null || _d === void 0 ? void 0 : _d[0];
                if (!hex || !/\b(cor|cores|prim[aá]ria|brand|marca|primary|accent|destaque)\b/i.test(line))
                    continue;
                var second = /secund|secondary|accent|destaque/i.test(line) && !/prim[aá]ria|primary|brand|marca/i.test(line);
                add(path, hex, line.replace(new RegExp(HEXRE, 'g'), '').trim().slice(0, 30) || 'cor', lower === 'skill.md' ? 5 : 4, second ? 'secundaria' : 'primaria');
            }
        }
    }
    // Cinza não é cor de marca.
    var colorful = cands.filter(function (c) { return (0, project_1.hexToOklch)(c.hex).C >= 0.04; });
    var best = function (role, skip) {
        var _a, _b;
        var by = new Map();
        for (var _i = 0, colorful_1 = colorful; _i < colorful_1.length; _i++) {
            var c = colorful_1[_i];
            if (c.role === role && c.hex !== skip)
                by.set(c.hex, ((_a = by.get(c.hex)) !== null && _a !== void 0 ? _a : 0) + c.score);
        }
        return (_b = __spreadArray([], by, true).sort(function (a, b) { return b[1] - a[1]; })[0]) === null || _b === void 0 ? void 0 : _b[0];
    };
    var primaria = (_e = best('primaria')) !== null && _e !== void 0 ? _e : best('secundaria');
    var secundaria = primaria ? best('secundaria', primaria) : undefined;
    var config = { tipo: 'projeto' };
    if (primaria)
        config.marca = secundaria ? { primaria: primaria, secundaria: secundaria } : { primaria: primaria };
    var used = new Set([primaria, secundaria]);
    var evidence = colorful.filter(function (c) { return used.has(c.hex); }).sort(function (a, b) { return b.score - a.score; }).map(function (c) { return c.ev; });
    return { config: config, evidence: evidence };
}
/** Raiz onde o importar não grava: dentro de .git (submódulo, repositório bare). Devolve o motivo, ou undefined. */
function rootRefusal(root, lang) {
    if (lang === void 0) { lang = 'pt'; }
    return (root.split(String.fromCharCode(92)).join('/') + '/').includes('/.git/') ? (0, i18n_1.tr)(lang, 'imp.refusal', { root: root }) : undefined;
}
