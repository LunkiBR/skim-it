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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ambientScene = ambientScene;
// Fosco: o fundo do skim-it depois de 2026-11-15. Sem ilustração, para não disputar com o texto em
// várias sessões abertas ao mesmo tempo (em tela dividida só a sessão em foco ganha vidro fosco).
// Só cor e luz, nunca desenho, e cada estado com um sinal que se lê de longe, nas bordas em volta do vidro:
// repouso quase cinza e sem brilho; trabalhando com o chão e os cantos na cor do projeto;
// esperando você com o chão cinza de novo e uma faixa de cores no alto, a aurora (coral, pêssego, rosa, magenta e violeta).
// Pedido de 2026-11-15: os três estados quase não se distinguiam (brilho 0,10 contra 0,20).
// 2026-11-28: o amarelo-ouro de "esperando você" ficou feio; a aurora venceu entre quatro direções.
// Cores da paleta indexada (hooks/palette.ts) e da aurora abaixo; modo claro pela media query do próprio SVG.
var braille_1 = require("./braille");
var color_1 = require("./color");
var palette_1 = require("./palette");
var W = 1600;
var H = 1000;
// Por estado: croma do chão (fração da paleta), força do brilho do projeto nos cantos e da aurora.
var LIGHTS = {
    idle: { ground: 0.3, glow: { dark: 0.05, light: 0.04 }, aurora: { dark: 0, light: 0 } },
    working: { ground: 1, glow: { dark: 0.5, light: 0.6 }, aurora: { dark: 0, light: 0 } },
    waiting: { ground: 0.3, glow: { dark: 0, light: 0 }, aurora: { dark: 1, light: 1 } },
};
// A aurora de "esperando você", da esquerda para a direita: [luminosidade, croma, matiz] no escuro e no claro. A mesma
// em todo projeto (longe do matiz da maioria: o chão fica cinza e a cor do projeto só volta no trabalhando). No escuro a
// luz soma (screen); no claro multiplica, por isso a luminosidade cai.
var AURORA = [
    { dark: [0.74, 0.19, 28], light: [0.6, 0.2, 28] },
    { dark: [0.84, 0.12, 62], light: [0.66, 0.14, 62] },
    { dark: [0.72, 0.2, 5], light: [0.58, 0.21, 5] },
    { dark: [0.68, 0.2, 340], light: [0.54, 0.21, 340] },
    { dark: [0.66, 0.18, 305], light: [0.52, 0.19, 305] },
];
var AURORA_AT = [0, 0.28, 0.52, 0.76, 1];
// arte: a arte em braille (hooks/braille.ts) por cima da luz e abaixo do grão. Com arte, a espera muda o fundo inteiro
// (pedido de 2026-11-30) e a faixa da aurora no alto sai.
function ambientScene(o) {
    var base = LIGHTS[o.state];
    var s = o.arte ? __assign(__assign({}, base), { aurora: { dark: 0, light: 0 } }) : base;
    var art = o.arte ? (0, braille_1.braille)({ hue: o.hue, state: o.state, arte: o.arte }) : { style: '', body: '' };
    var _a = (0, palette_1.scenePalette)({ hue: o.hue, chroma: s.ground }), dark = _a.dark, light = _a.light;
    var ink = (0, palette_1.scenePalette)({ hue: o.hue });
    var hex = function (m) { return AURORA.map(function (c) { return color_1.oklchFit.apply(void 0, c[m]); }); };
    var stops = function (m) { return hex(m).map(function (c, i) { return ".w".concat(i, "{stop-color:").concat(c, "}"); }).join(''); };
    // Sem animação (2026-11-30): a RAM é o gargalo de quem roda muitas sessões, e o respirar do trabalhando custava uns 15 MB
    // a mais no Edge sem janela (camada animada do tamanho da janela); o Desktop já parava o movimento do fundo.
    var style = ".a{stop-color:".concat(dark.ground0, "}.b{stop-color:").concat(dark.ground1, "}.p{stop-color:").concat(ink.dark.inkStrong, "}").concat(stops('dark')) +
        ".gl{opacity:".concat(s.glow.dark, "}.wm{mix-blend-mode:screen;opacity:").concat(s.aurora.dark, "}") +
        "@media (prefers-color-scheme: light){.wm{mix-blend-mode:multiply;opacity:".concat(s.aurora.light, "}.a{stop-color:").concat(light.ground0, "}.b{stop-color:").concat(light.ground1, "}.p{stop-color:").concat(ink.light.tint, "}.gl{mix-blend-mode:multiply}").concat(stops('light'), ".gl{opacity:").concat(s.glow.light, "}}") +
        art.style;
    return ("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ".concat(W, " ").concat(H, "\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid slice\">") +
        "<style>".concat(style, "</style><defs>") +
        "<linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0.4\" y2=\"1\"><stop offset=\"0\" class=\"a\"/><stop offset=\"1\" class=\"b\"/></linearGradient>" +
        "<radialGradient id=\"tr\" cx=\"1\" cy=\"0\" r=\"0.95\"><stop offset=\"0\" class=\"p\"/><stop offset=\"1\" class=\"p\" stop-opacity=\"0\"/></radialGradient>" +
        "<radialGradient id=\"bl\" cx=\"0\" cy=\"1\" r=\"0.8\"><stop offset=\"0\" class=\"p\"/><stop offset=\"1\" class=\"p\" stop-opacity=\"0\"/></radialGradient>" +
        // Aurora: uma faixa de cores no alto da janela, onde a moldura em volta do vidro aparece, que some para baixo.
        // Faixa e máscara separadas: o degradê vai da esquerda para a direita e a máscara só apaga de cima para baixo.
        "<linearGradient id=\"ah\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">".concat(AURORA_AT.map(function (o, i) { return "<stop offset=\"".concat(o, "\" class=\"w").concat(i, "\"/>"); }).join(''), "</linearGradient>") +
        "<linearGradient id=\"av\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".05\" stop-color=\"#fff\" stop-opacity=\".62\"/><stop offset=\".22\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient>" +
        "<mask id=\"am\"><rect width=\"".concat(W, "\" height=\"").concat(H, "\" fill=\"url(#av)\"/></mask>") +
        "<filter id=\"grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"saturate\" values=\"0\"/></filter>" +
        "</defs>" +
        "<rect width=\"".concat(W, "\" height=\"").concat(H, "\" fill=\"url(#bg)\"/>") +
        "<g class=\"gl\"><rect width=\"".concat(W, "\" height=\"").concat(H, "\" fill=\"url(#tr)\"/><rect width=\"").concat(W, "\" height=\"").concat(H, "\" fill=\"url(#bl)\"/></g>") +
        "<g class=\"wm\"><rect width=\"".concat(W, "\" height=\"").concat(H, "\" fill=\"url(#ah)\" mask=\"url(#am)\"/></g>") +
        art.body +
        "<rect width=\"".concat(W, "\" height=\"").concat(H, "\" filter=\"url(#grain)\" opacity=\".035\" style=\"mix-blend-mode:overlay\"/>") +
        "</svg>");
}
