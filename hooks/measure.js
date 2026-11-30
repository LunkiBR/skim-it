"use strict";
// Largura de texto para o SVG da band (v4): o Svg não mede texto, então o mod estima por uma tabela de
// larguras (em de um corpo, para uma sans de interface como Segoe UI, SF e Inter). Puro, sem `$`.
// shortcut: é uma estimativa (erro de poucos por cento); se o texto desenhado passar do espaço, ajuste a tabela.
// Testada em scripts/check-measure.mjs.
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
exports.textWidth = textWidth;
exports.fitText = fitText;
var W = {};
var put = function (chars, em) {
    for (var _i = 0, chars_1 = chars; _i < chars_1.length; _i++) {
        var c = chars_1[_i];
        W[c] = em;
    }
};
put(' ', 0.27);
put('il.,:;|!\'', 0.25);
put('jI', 0.26);
put('ft()[]{}', 0.33);
put('r-', 0.36);
put('/', 0.38);
put('sJ', 0.44);
put('cvxyzk', 0.5);
put('aeSEFLZ', 0.54);
put('0123456789', 0.57);
put('bdghnopqu', 0.59);
put('BPRTYX', 0.6);
put('ACDGHKNUV', 0.7);
put('O', 0.8);
put('w', 0.78);
put('mM', 0.87);
put('W', 0.96);
put('+=<>~', 0.6);
put('•·', 0.4);
put('…', 0.9);
put('#%&@', 0.8);
put('_', 0.5);
put('?', 0.5);
put('"', 0.38);
var WEIGHT = { 400: 1, 500: 1.015, 600: 1.04, 700: 1.065 };
var FALLBACK = 0.58;
var base = function (c) { return c.normalize('NFD').replace(/[̀-ͯ]/g, ''); };
/** Largura estimada em px de `text` no corpo `size` e peso `weight` (400, 500, 600 ou 700). */
function textWidth(text, size, weight) {
    var _a, _b, _c;
    if (weight === void 0) { weight = 400; }
    var em = 0;
    for (var _i = 0, text_1 = text; _i < text_1.length; _i++) {
        var c = text_1[_i];
        em += (_b = (_a = W[base(c)]) !== null && _a !== void 0 ? _a : W[c]) !== null && _b !== void 0 ? _b : FALLBACK;
    }
    return em * size * ((_c = WEIGHT[weight]) !== null && _c !== void 0 ? _c : 1);
}
/** Corta com reticências até caber em `max` px; devolve o próprio texto quando já cabe. */
function fitText(text, size, weight, max) {
    if (textWidth(text, size, weight) <= max)
        return text;
    var chars = __spreadArray([], text, true);
    while (chars.length > 0 && textWidth(chars.join('').trimEnd() + '…', size, weight) > max)
        chars.pop();
    return chars.length === 0 ? '' : chars.join('').trimEnd() + '…';
}
