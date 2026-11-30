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
exports.UNPAINTED = exports.LOOK = exports.lookArgs = exports.SCENE_HUE = exports.SCENE_ID = exports.BASE = exports.ANCHORS = void 0;
var make_colors_js_1 = require("./make-colors.js");
var v4_1 = require("./v4");
// Exportados para scripts/check-look.mjs conferir as metas sobre os mesmos valores. Os neutros são os do
// sistema v4 (hooks/v4.ts): cinzas quentes quase sem croma, texto forte, secundário e fraco.
exports.ANCHORS = { light: (0, v4_1.themeAnchors)(false), dark: (0, v4_1.themeAnchors)(true) };
exports.BASE = (0, make_colors_js_1.makeColors)({
    label: 'skim-it',
    id: 'skim-it-base',
    contrast: 'more',
    // Status com sentido preservado: vermelho, verde, âmbar. O acento é a cor do projeto saturada: um aço
    // quase neutro (#5b7ea6) deixava comando e skill no prompt (/social-design) da cor do texto.
    roles: { accent: '#2f8adc', danger: '#c4453c', success: '#3f9a62', warning: '#b7791f', pro: '#7a5fae' },
    light: __assign({ gray: { anchors: __assign({}, exports.ANCHORS.light) } }, (0, v4_1.neutralAccent)(false)),
    dark: __assign({ gray: { anchors: __assign({}, exports.ANCHORS.dark) } }, (0, v4_1.neutralAccent)(true)),
});
// Fundo como cena (SVG desenhado no hook de Backdrop, ver register.tsx): o fosco (hooks/ambient.ts),
// só cor, que muda com o estado da sessão. O nome da cena vai em `scene` e em `id`, como no theme-examples (Desktops
// anteriores leem `id`). A cena tem os dois modos na própria media query, então não força modo.
// A paleta pinta barra lateral, painéis e cartões onde o Desktop lê `colors`.
exports.SCENE_ID = 'skim-it-fosco';
exports.SCENE_HUE = 250;
// Look com o fundo fosco; `colors` vem do base ou do look do projeto (hooks/lookgen.ts).
var lookArgs = function (colors) {
    return ({ colors: colors, backdrop: { scene: exports.SCENE_ID, id: exports.SCENE_ID, glass: { blur: 12, opacity: 0.64 } } });
};
exports.lookArgs = lookArgs;
exports.LOOK = (0, exports.lookArgs)(exports.BASE.theme);
// A linha de `problems` que faria o Desktop ignorar o look inteiro.
exports.UNPAINTED = exports.BASE.problems.find(function (line) { return line.startsWith("Desktop won't paint"); });
