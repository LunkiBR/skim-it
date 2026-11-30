"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseArte = exports.ARTES = void 0;
exports.braille = braille;
var arte_dados_1 = require("./arte-dados");
var color_1 = require("./color");
exports.ARTES = ['nebulosa', 'correntes'];
/** O ajuste guardado (`fundoArte`): nebulosa por padrão, correntes, ou 'nenhuma' (null: só o fundo fosco). */
var parseArte = function (v) { return (v === 'correntes' ? 'correntes' : v === 'nenhuma' ? null : 'nebulosa'); };
exports.parseArte = parseArte;
var W = 1600;
var H = 1000;
// Tamanho da letra do braille a 2 unidades por ponto: os 15 px da Maré (4 por ponto) pela metade.
var FONT_SIZE = 7.5;
// shortcut: avanço e altura do braille são os do Segoe UI Symbol (0,753 em), como na Maré; em outra fonte a grade
// fica um pouco desigual. Trocar se o app for além do Windows.
var FONT = "\"Segoe UI Symbol\",\"Apple Braille\",\"Cascadia Mono\",monospace";
var r1 = function (n) { return Math.round(n * 10) / 10; };
var STATE = {
    idle: { chroma: 0.55, paleta: 'projeto', opacity: { dark: 0.7, light: 0.6 }, under: [0.38, 0.05, null, 0.55] },
    working: { chroma: 1, paleta: 'projeto', opacity: { dark: 0.95, light: 0.85 }, under: null },
    waiting: { chroma: 1, paleta: 'aurora', opacity: { dark: 1, light: 0.85 }, under: [0.34, 0.11, 330, 0.75] },
};
/** Cinco degraus por modo, do fundo ao brilho. Projeto: quatro tons vizinhos do matiz; aurora: violeta a pêssego. */
function palette(paleta, hue, chroma, mode) {
    var steps = paleta === 'projeto'
        ? mode === 'dark'
            ? [[0.5, 0.13, hue - 40], [0.6, 0.15, hue - 14], [0.7, 0.15, hue + 12], [0.8, 0.12, hue + 38], [0.95, 0.04, hue + 20]]
            : [[0.62, 0.13, hue - 40], [0.55, 0.16, hue - 14], [0.48, 0.17, hue + 12], [0.42, 0.16, hue + 38], [0.32, 0.1, hue + 20]]
        : mode === 'dark'
            ? [[0.62, 0.2, 305], [0.68, 0.22, 340], [0.74, 0.2, 5], [0.8, 0.16, 32], [0.95, 0.06, 60]]
            : [[0.6, 0.15, 305], [0.55, 0.19, 340], [0.5, 0.2, 5], [0.48, 0.17, 32], [0.4, 0.12, 45]];
    return steps.map(function (_a) {
        var L = _a[0], C = _a[1], H = _a[2];
        return (0, color_1.oklchFit)(L, C * chroma, H);
    });
}
/** No claro, um papel tingido por baixo da arte (fundo branco não agradou): o matiz do projeto, ou rosado na espera. */
var paper = function (paleta, hue) { return (paleta === 'projeto' ? (0, color_1.oklchFit)(0.9, 0.035, hue) : (0, color_1.oklchFit)(0.9, 0.04, 10)); };
/** CSS e <g> de uma arte em braille para um estado e um matiz de projeto. */
function braille(o) {
    var _a, _b;
    var st = STATE[o.state];
    var dark = palette(st.paleta, o.hue, st.chroma, 'dark');
    var light = palette(st.paleta, o.hue, st.chroma, 'light');
    var style = ".bf{font:".concat(FONT_SIZE, "px ").concat(FONT, ";opacity:").concat(st.opacity.dark, ";pointer-events:none}") +
        dark.map(function (c, i) { return ".bf".concat(i, "{fill:").concat(c, "}"); }).join('') +
        ".bfg{display:none}" +
        "@media (prefers-color-scheme: light){.bfu{display:none}.bf{opacity:".concat(st.opacity.light, "}").concat(light.map(function (c, i) { return ".bf".concat(i, "{fill:").concat(c, "}"); }).join('')) +
        ".bfg{display:inline;fill:".concat(paper(st.paleta, o.hue), "}}");
    var body = arte_dados_1.ARTE_DADOS[o.arte].map(function (t, i) { return (t ? "<g class=\"bf".concat(i, "\">").concat(t, "</g>") : ''); }).join('');
    // Luz de baixo (só no escuro): mais forte no rodapé, onde a arte se junta, e ainda presente no alto.
    var u = st.under;
    var under = u
        ? "<linearGradient id=\"bfu\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"".concat((0, color_1.oklchFit)(u[0], u[1], (_a = u[2]) !== null && _a !== void 0 ? _a : o.hue), "\" stop-opacity=\"").concat(r1(u[3] * 50) / 100, "\"/><stop offset=\"1\" stop-color=\"").concat((0, color_1.oklchFit)(u[0], u[1], (_b = u[2]) !== null && _b !== void 0 ? _b : o.hue), "\" stop-opacity=\"").concat(u[3], "\"/></linearGradient>") +
            "<rect class=\"bfu\" width=\"".concat(W, "\" height=\"").concat(H, "\" fill=\"url(#bfu)\"/>")
        : '';
    return { style: style, body: under + "<rect class=\"bfg\" width=\"".concat(W, "\" height=\"").concat(H, "\"/>") + (body ? "<g class=\"bf\">".concat(body, "</g>") : '') };
}
