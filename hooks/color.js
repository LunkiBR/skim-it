"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.oklch = oklch;
exports.oklchFit = oklchFit;
// OKLCH para hex sRGB, para o mod gerar cores a partir do matiz do projeto.
function linear(L, C, H) {
    var a = C * Math.cos((H * Math.PI) / 180);
    var b = C * Math.sin((H * Math.PI) / 180);
    var l = Math.pow((L + 0.3963377774 * a + 0.2158037573 * b), 3);
    var m = Math.pow((L - 0.1055613458 * a - 0.0638541728 * b), 3);
    var s = Math.pow((L - 0.0894841775 * a - 1.291485548 * b), 3);
    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
}
/** Fora da gama, corta cada canal (o matiz pode escorregar; para manter o matiz use oklchFit). */
function oklch(L, C, H) {
    return ('#' +
        linear(L, C, H)
            .map(function (v) {
            var x = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, (1 / 2.4)) - 0.055;
            return Math.round(Math.min(1, Math.max(0, x)) * 255)
                .toString(16)
                .padStart(2, '0');
        })
            .join(''));
}
/** Como oklch, mas fora da gama baixa o croma até caber, sem mexer no matiz nem na luminosidade. */
function oklchFit(L, C, H) {
    var fits = function (c) { return linear(L, c, H).every(function (v) { return v >= -0.0005 && v <= 1.0005; }); };
    if (fits(C))
        return oklch(L, C, H);
    var lo = 0;
    var hi = C;
    for (var i = 0; i < 14; i++) {
        var mid = (lo + hi) / 2;
        if (fits(mid))
            lo = mid;
        else
            hi = mid;
    }
    return oklch(L, lo, H);
}
