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
exports.contrast = void 0;
exports.tintAnchors = tintAnchors;
exports.projectLook = projectLook;
// Look gerado do matiz do projeto (v0.4; neutros do sistema v4 desde 2026-11-15): superfícies e texto são os
// neutros de hooks/v4.ts em todos os projetos, só o acento e os estados seguem o matiz e mantêm o sentido.
// Mesma forma do look base (hooks/look.ts).
var color_1 = require("./color");
var project_1 = require("./project");
var make_colors_js_1 = require("./make-colors.js");
var v4_1 = require("./v4");
Object.defineProperty(exports, "contrast", { enumerable: true, get: function () { return v4_1.contrast; } });
var mod = function (h) { return ((h % 360) + 360) % 360; };
var diff = function (a, b) { return ((((a - b) % 360) + 540) % 360) - 180; };
/** Afasta o matiz do estado (vermelho, verde, âmbar) do acento em até 22 graus; o sentido não muda. */
function status(nominal, accent) {
    var d = diff(nominal, accent);
    if (Math.abs(d) >= 35)
        return nominal;
    return mod(nominal + (d < 0 ? -1 : 1) * Math.min(22, 35 - Math.abs(d)));
}
/**
 * As superfícies com um pouco do matiz do projeto (pedido de 2026-11-30: o painel da direita, opaco, ficava cinza
 * enquanto a barra da esquerda, de vidro, mostrava o fundo). A mesma luminosidade dos neutros, então o contraste do texto
 * quase não muda; o motor confere a meta 'more' do mesmo jeito.
 */
function tintAnchors(anchors, hue, chroma) {
    var out = __assign({}, anchors);
    for (var _i = 0, _a = Object.keys(out); _i < _a.length; _i++) {
        var k = _a[_i];
        if (String(k).startsWith('surface-'))
            out[k] = (0, color_1.oklchFit)((0, project_1.hexToOklch)(out[k]).L, chroma, hue);
    }
    return out;
}
/** Intensidade só mexe no croma do acento; superfícies tingidas de leve pelo matiz do projeto, texto neutro. */
function projectLook(hue, o) {
    var _a;
    if (o === void 0) { o = {}; }
    var vib = o.intensidade === 'vibrante';
    var accentHue = o.accentHex ? (0, project_1.hexToOklch)(o.accentHex).H : hue;
    var accent = (_a = o.accentHex) !== null && _a !== void 0 ? _a : (0, color_1.oklchFit)(0.62, vib ? 0.19 : 0.15, hue);
    var light = tintAnchors((0, v4_1.themeAnchors)(false), hue, 0.014);
    var dark = tintAnchors((0, v4_1.themeAnchors)(true), hue, 0.024);
    var roles = {
        accent: accent,
        danger: (0, color_1.oklchFit)(0.58, 0.17, status(27, accentHue)),
        success: (0, color_1.oklchFit)(0.62, 0.14, status(150, accentHue)),
        // Âmbar brilhante do sistema v4 (a família de B, D e F aprovada na revisão de cores); o motor deriva cada modo.
        warning: (0, color_1.oklchFit)(0.80, 0.16, status(80, accentHue)),
        pro: (0, color_1.oklchFit)(0.55, 0.12, mod(accentHue + 120)),
    };
    var _b = (0, make_colors_js_1.makeColors)({
        label: 'skim-it',
        id: 'skim-it-projeto',
        contrast: 'more',
        roles: roles,
        light: __assign({ gray: { anchors: light } }, (0, v4_1.neutralAccent)(false)),
        dark: __assign({ gray: { anchors: dark } }, (0, v4_1.neutralAccent)(true)),
    }), theme = _b.theme, problems = _b.problems;
    return { anchors: { light: light, dark: dark }, roles: roles, problems: problems, theme: theme };
}
