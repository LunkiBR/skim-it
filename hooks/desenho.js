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
exports.FAIXA_LEFT_W = void 0;
exports.tierOf = tierOf;
exports.statusIcon = statusIcon;
exports.blockPiece = blockPiece;
exports.numberPiece = numberPiece;
exports.countPill = countPill;
exports.groupHeader = groupHeader;
exports.rulePiece = rulePiece;
exports.faixa = faixa;
exports.faixaParts = faixaParts;
exports.chipWidth = chipWidth;
exports.planFleet = planFleet;
exports.fleetPiece = fleetPiece;
exports.countsPiece = countsPiece;
exports.gitPiece = gitPiece;
exports.pillPiece = pillPiece;
exports.dividerPiece = dividerPiece;
exports.branchIconPiece = branchIconPiece;
exports.statusIconPiece = statusIconPiece;
exports.amberIconPiece = amberIconPiece;
var measure_1 = require("./measure");
var v4_1 = require("./v4");
/** A largura útil em px (a célula do Desktop mede cerca de 7 px) decide a forma da frota. */
function tierOf(px) {
    return px >= 900 ? 'wide' : px >= 680 ? 'medium' : px >= 480 ? 'narrow' : 'minimal';
}
/** Ícone do estado; esperando é "aprovar" quando o pedido é de aprovação e "responder" nos outros casos. */
function statusIcon(status, waitingWhat) {
    switch (status) {
        case 'precisa': return (waitingWhat === null || waitingWhat === void 0 ? void 0 : waitingWhat.startsWith('aprovar')) ? 'approve' : 'answer';
        case 'rodando': return 'running';
        case 'segundo-plano': return 'background';
        case 'pronta': return 'ready';
        case 'sem-sinal': return 'nosignal';
        default: return 'stopped';
    }
}
var numClass = function (idx) { return 'f-n' + Math.min(Math.max(0, idx), 9); };
// ---- bloco do projeto, número e contagens ----
/** O bloco do projeto (altura 28, raio 6, fundo project/9, nome 13/600 na tinta) sem o SVG em volta. */
function blockBody(x, y, name, nameW) {
    return "<rect x=\"".concat(x, "\" y=\"").concat(y, "\" width=\"").concat(20 + nameW, "\" height=\"28\" rx=\"6\" class=\"f-p9\"/>") + (0, v4_1.txt)(x + 10, y + 14, name, 13, 600, 'f-pink');
}
/** O bloco do projeto sozinho (cartão de ajustes). */
function blockPiece(name, hue, max) {
    if (max === void 0) { max = 220; }
    var text = (0, measure_1.fitText)(name, 13, 600, max);
    var nameW = (0, measure_1.textWidth)(text, 13, 600);
    return { source: (0, v4_1.svg)(20 + nameW, 28, blockBody(0, 0, text, nameW), hue), width: 20 + nameW, height: 28 };
}
/** O número da sessão: 12 negrito, sem quadrado, centrado num espaço de 20 px; colorido, ou em `cls` (a faixa usa o texto forte). */
function numberPiece(idx, hue, cls) {
    return { source: (0, v4_1.svg)(20, 20, (0, v4_1.txt)(10, 10, String(idx + 1), 12, 700, cls !== null && cls !== void 0 ? cls : numClass(idx), ' text-anchor="middle"'), hue), width: 20, height: 20 };
}
/** Pílula de contagem (altura 20, redonda): `fill` é um token (s3, s4, s5). */
function countPill(text, fill, hue) {
    var w = Math.max(20, Math.ceil((0, measure_1.textWidth)(text, 12, 500)) + 16);
    var body = "<rect width=\"".concat(w, "\" height=\"20\" rx=\"10\" class=\"f-").concat(fill, "\"/>") + (0, v4_1.txt)(w / 2, 10, text, 12, 500, 'f-sec', ' text-anchor="middle"');
    return { source: (0, v4_1.svg)(w, 20, body, hue), width: w, height: 20 };
}
/** Cabeçalho de grupo do painel: rótulo em caixa alta 11/600 com 6% de tracking, e a contagem em pílula. */
function groupHeader(label, count, hue) {
    var up = label.toUpperCase();
    var tw = (0, measure_1.textWidth)(up, 11, 600) + up.length * 0.66;
    var c = String(count);
    var pw = Math.max(20, Math.ceil((0, measure_1.textWidth)(c, 11, 500)) + 14);
    var w = Math.ceil(tw) + 8 + pw;
    var body = (0, v4_1.txt)(0, 10, up, 11, 600, 'f-weak', ' letter-spacing="0.66"') +
        "<rect x=\"".concat(Math.ceil(tw) + 8, "\" width=\"").concat(pw, "\" height=\"20\" rx=\"10\" class=\"f-s3\"/>") +
        (0, v4_1.txt)(Math.ceil(tw) + 8 + pw / 2, 10, c, 11, 500, 'f-weak', ' text-anchor="middle"');
    return { source: (0, v4_1.svg)(w, 20, body, hue), width: w, height: 20 };
}
/** Linha fina de 1 px na cor de borda (divisória do cartão de ajustes). */
function rulePiece(width, hue) {
    var w = Math.max(1, Math.round(width));
    return { source: (0, v4_1.svg)(w, 1, "<rect width=\"".concat(w, "\" height=\"1\" class=\"f-b6\"/>"), hue), width: w, height: 1 };
}
/** A faixa: altura 36, raio 8, fundo project/3 e borda project/6; bloco, número, assunto e o estado desta sessão. */
function faixa(o) {
    var w = Math.max(120, Math.round(o.w));
    var attention = o.status === 'precisa';
    var border = attention ? 's-a6' : o.status === 'pronta' ? 's-p6' : 's-b6';
    var labelColor = attention ? 'f-a11' : o.status === 'pronta' ? 'f-p11' : 'f-sec';
    var labelW = (0, measure_1.textWidth)(o.statusLabel, 12, 500);
    var pillW = o.minimal ? 28 : Math.ceil(10 + 14 + 6 + labelW + 10);
    var right = w - 4 - pillW;
    var body = "<rect x=\".5\" y=\".5\" width=\"".concat(w - 1, "\" height=\"35\" rx=\"7.5\" class=\"f-p3 s-p6\"/>");
    body += "<rect x=\"".concat(right + 0.5, "\" y=\"4.5\" width=\"").concat(pillW - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 ").concat(border, "\"/>");
    var kind = statusIcon(o.status, o.waitingWhat);
    body += o.minimal ? (0, v4_1.icon)(kind, right + 7, 11) : (0, v4_1.icon)(kind, right + 10, 11) + (0, v4_1.txt)(right + 10 + 14 + 6, 18, o.statusLabel, 12, 500, labelColor);
    if (o.minimal && o.waiting > 0) {
        var c = String(o.waiting);
        var cw = Math.ceil(10 + 14 + 6 + (0, measure_1.textWidth)(c, 12, 500) + 10);
        right -= 8 + cw;
        body += "<rect x=\"".concat(right + 0.5, "\" y=\"4.5\" width=\"").concat(cw - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 s-a6\"/>") + (0, v4_1.icon)('approve', right + 10, 11) + (0, v4_1.txt)(right + 10 + 14 + 6, 18, c, 12, 500, 'f-a11');
    }
    var numW = o.solo ? 0 : 20 + (o.minimal ? 0 : 4 + Math.ceil((0, measure_1.textWidth)(o.ofText, 12, 500)));
    var nameMax = Math.max(30, o.minimal ? right - 8 - 4 - 20 - 8 - numW : Math.min(220, right - 8 - 4 - 20 - 8 - numW - 120));
    var name = (0, measure_1.fitText)(o.name, 13, 600, nameMax);
    var nameW = Math.ceil((0, measure_1.textWidth)(name, 13, 600));
    body += blockBody(4, 4, name, nameW);
    var numX = 4 + 20 + nameW + 8;
    if (!o.solo) {
        body += (0, v4_1.txt)(numX + 10, 18, String(o.idx + 1), 12, 700, numClass(o.idx), ' text-anchor="middle"');
        if (!o.minimal)
            body += (0, v4_1.txt)(numX + 24, 18, o.ofText, 12, 500, 'f-p11');
    }
    var shownTopic = '';
    if (!o.minimal) {
        var divX = o.solo ? numX : numX + numW + 8;
        var tx = divX + 1 + 8;
        var tMax = right - 8 - tx;
        if (tMax >= 40 && o.topic) {
            shownTopic = (0, measure_1.fitText)(o.topic, 13, 400, tMax);
            body += "<rect x=\"".concat(divX, "\" y=\"10\" width=\"1\" height=\"16\" class=\"f-p6\"/>") + (0, v4_1.txt)(tx, 18, shownTopic, 13, 400, 'f-p12');
        }
    }
    var alt = [o.name, o.solo ? '' : "".concat(o.seqLabel, " ").concat(o.ofText), o.topic, o.statusLabel, o.waiting > 0 ? o.waitingAlt : ''].filter(Boolean).join('. ');
    return { source: (0, v4_1.svg)(w, 36, body, o.hue), alt: alt, height: 36 };
}
/** Largura da peça esquerda da faixa: sempre maior que a janela; a caixa que a contém corta onde a linha acaba. */
exports.FAIXA_LEFT_W = 2400;
/**
 * A faixa em duas peças, para encher a linha sem saber a largura em px (o Desktop só dá colunas):
 * a esquerda (bloco, número, assunto) é larga e a Box com overflow corta onde a linha acaba; a direita
 * (contador e estado) fica colada na borda. O fundo e a borda continuam de uma peça na outra sem emenda.
 * `o.w` é a largura estimada e serve só para o assunto caber antes do estado (estimativa baixa: corta antes).
 */
function faixaParts(o) {
    var attention = o.status === 'precisa';
    var border = attention ? 's-a6' : o.status === 'pronta' ? 's-p6' : 's-b6';
    var labelColor = attention ? 'f-a11' : o.status === 'pronta' ? 'f-p11' : 'f-sec';
    var pillW = o.minimal ? 28 : Math.ceil(10 + 14 + 6 + (0, measure_1.textWidth)(o.statusLabel, 12, 500) + 10);
    // Direita: 8 de folga, o contador âmbar (só na mínima), o estado e 4 até a borda.
    var rx = 8;
    var rbody = '';
    if (o.minimal && o.waiting > 0) {
        var c = String(o.waiting);
        var cw = Math.ceil(10 + 14 + 6 + (0, measure_1.textWidth)(c, 12, 500) + 10);
        rbody += "<rect x=\"".concat(rx + 0.5, "\" y=\"4.5\" width=\"").concat(cw - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 s-a6\"/>") + (0, v4_1.icon)('approve', rx + 10, 11) + (0, v4_1.txt)(rx + 10 + 14 + 6, 18, c, 12, 500, 'f-a11');
        rx += cw + 8;
    }
    rbody += "<rect x=\"".concat(rx + 0.5, "\" y=\"4.5\" width=\"").concat(pillW - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 ").concat(border, "\"/>");
    var kind = statusIcon(o.status, o.waitingWhat);
    rbody += o.minimal ? (0, v4_1.icon)(kind, rx + 7, 11) : (0, v4_1.icon)(kind, rx + 10, 11) + (0, v4_1.txt)(rx + 10 + 14 + 6, 18, o.statusLabel, 12, 500, labelColor);
    var rw = rx + pillW + 4;
    // O fundo da direita começa fora da peça (x negativo) para a borda de cima e de baixo emendar com a esquerda.
    var right = (0, v4_1.svg)(rw, 36, "<rect x=\"-20\" y=\".5\" width=\"".concat(rw + 20 - 0.5, "\" height=\"35\" rx=\"7.5\" class=\"f-p3 s-p6\"/>") + rbody, o.hue);
    // Esquerda: o fundo passa da largura da peça, então o lado direito dela nunca mostra canto nem borda.
    var room = Math.max(120, Math.round(o.w)) - rw;
    var numW = o.solo ? 0 : 20 + (o.minimal ? 0 : 4 + Math.ceil((0, measure_1.textWidth)(o.ofText, 12, 500)));
    var nameMax = Math.max(30, o.minimal ? room - 4 - 20 - 8 - numW : Math.min(220, room - 4 - 20 - 8 - numW - 120));
    var name = (0, measure_1.fitText)(o.name, 13, 600, nameMax);
    var nameW = Math.ceil((0, measure_1.textWidth)(name, 13, 600));
    var lbody = "<rect x=\".5\" y=\".5\" width=\"".concat(exports.FAIXA_LEFT_W + 20, "\" height=\"35\" rx=\"7.5\" class=\"f-p3 s-p6\"/>") + blockBody(4, 4, name, nameW);
    var numX = 4 + 20 + nameW + 8;
    if (!o.solo) {
        lbody += (0, v4_1.txt)(numX + 10, 18, String(o.idx + 1), 12, 700, numClass(o.idx), ' text-anchor="middle"');
        if (!o.minimal)
            lbody += (0, v4_1.txt)(numX + 24, 18, o.ofText, 12, 500, 'f-p11');
    }
    if (!o.minimal) {
        var divX = o.solo ? numX : numX + numW + 8;
        var tx = divX + 9;
        var tMax = room - tx;
        if (tMax >= 40 && o.topic)
            lbody += "<rect x=\"".concat(divX, "\" y=\"10\" width=\"1\" height=\"16\" class=\"f-p6\"/>") + (0, v4_1.txt)(tx, 18, (0, measure_1.fitText)(o.topic, 13, 400, tMax), 13, 400, 'f-p12');
    }
    var alt = [o.name, o.solo ? '' : "".concat(o.seqLabel, " ").concat(o.ofText), o.topic, o.statusLabel, o.waiting > 0 ? o.waitingAlt : ''].filter(Boolean).join('. ');
    return { left: { source: (0, v4_1.svg)(exports.FAIXA_LEFT_W, 36, lbody, o.hue), width: exports.FAIXA_LEFT_W, height: 36 }, right: { source: right, width: rw, height: 36 }, alt: alt };
}
var plusWidth = function (n) { return Math.ceil(10 + (0, measure_1.textWidth)('+' + n, 12, 500) + 10); };
function chipTitle(c) {
    return c.titled > 0 ? (0, measure_1.fitText)(c.title, 12, 500, c.titled) : '';
}
/** Chip: altura 28, padding esquerdo 4 e direito 10, espaço de 6; número (20), ícone (14) e título opcional. */
function chipWidth(c) {
    var t = chipTitle(c);
    return Math.ceil(4 + 20 + 6 + 14 + (t ? 6 + (0, measure_1.textWidth)(t, 12, 500) : 0) + 10);
}
function stripWidth(chips, plus) {
    var widths = chips.map(chipWidth);
    if (plus > 0)
        widths.push(plusWidth(plus));
    return widths.length === 0 ? 0 : 4 + widths.reduce(function (a, b) { return a + b; }, 0) + 8 * (widths.length - 1);
}
/**
 * Quais chips cabem. Larga: quem espera com título (até 160 px), mais uma sessão com título (até 96) e as
 * outras só com número e ícone; média: o mesmo sem a sessão extra, no máximo 5 chips. O que não cabe vira "+N".
 */
function planFleet(items, px, tier, reserve) {
    if (reserve === void 0) { reserve = 104; }
    var avail = px - reserve;
    var extra = tier === 'wide' ? 1 : 0;
    var all = items.map(function (it) { return (__assign(__assign({}, it), { titled: it.status === 'precisa' ? 160 : extra-- > 0 ? 96 : 0 })); });
    var chips = all.slice(0, tier === 'medium' ? 5 : all.length);
    while (chips.length > 0 && stripWidth(chips, items.length - chips.length) > avail)
        chips.pop();
    return { chips: chips, plus: items.length - chips.length };
}
function chipBody(x, w, waiting, inner, tip) {
    var rect = waiting
        ? "<rect x=\".5\" y=\".5\" width=\"".concat(w - 1, "\" height=\"27\" rx=\"5.5\" class=\"bg f-s3 s-a6\"/>")
        : "<rect width=\"".concat(w, "\" height=\"28\" rx=\"6\" class=\"bg f-s3\"/>");
    return "<g class=\"hv\" transform=\"translate(".concat(x, " 0)\"><title>").concat((0, v4_1.esc)(tip), "</title>").concat(rect).concat(inner, "</g>");
}
/** A frota em um só SVG (chips e "+N"); o título de cada chip carrega o detalhe para o tooltip. Peça interativa. */
function fleetPiece(chips, plus, hue, sessionWord) {
    var x = 4;
    var body = '';
    for (var _i = 0, chips_1 = chips; _i < chips_1.length; _i++) {
        var c = chips_1[_i];
        var w = chipWidth(c);
        var t = chipTitle(c);
        var inner = (0, v4_1.txt)(14, 14, String(c.idx + 1), 12, 700, numClass(c.idx), ' text-anchor="middle"') +
            (0, v4_1.icon)(statusIcon(c.status, c.waitingWhat), 30, 7) +
            (t ? (0, v4_1.txt)(50, 14, t, 12, 500, 'f-strong') : '');
        body += chipBody(x, w, c.status === 'precisa', inner, "".concat(sessionWord, " ").concat(c.idx + 1, " \u00B7 ").concat(c.title, " \u00B7 ").concat(c.detail));
        x += w + 8;
    }
    if (plus > 0) {
        var w = plusWidth(plus);
        body += "<g transform=\"translate(".concat(x, " 0)\"><rect width=\"").concat(w, "\" height=\"28\" rx=\"6\" class=\"f-s3\"/>").concat((0, v4_1.txt)(w / 2, 14, '+' + plus, 12, 500, 'f-sec', ' text-anchor="middle"'), "</g>");
        x += w + 8;
    }
    var width = Math.max(1, x - 8);
    return { source: (0, v4_1.svg)(width, 28, body, hue, true), width: width, height: 28 };
}
/** Largura estreita: um chip por estado, com ícone e contagem (quem espera aparece no aviso). */
function countsPiece(items, hue) {
    var x = 4;
    var body = '';
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var it = items_1[_i];
        var c = String(it.count);
        var w = Math.ceil(4 + 14 + 6 + (0, measure_1.textWidth)(c, 12, 500) + 10);
        var inner = (0, v4_1.icon)(it.kind, 8, 7) + (0, v4_1.txt)(8 + 14 + 6, 14, c, 12, 500, 'f-strong');
        body += chipBody(x, w, false, inner, it.count + ' ' + it.label);
        x += w + 8;
    }
    var width = Math.max(1, x - 8);
    return { source: (0, v4_1.svg)(width, 28, body, hue, true), width: width, height: 28 };
}
// ---- Git ----
var BRANCH = '<g fill="none" class="s-weak" stroke-width="1.3" stroke-linecap="round"><circle cx="3.5" cy="3" r="1.6"/><circle cx="3.5" cy="11" r="1.6"/><circle cx="10.5" cy="5" r="1.6"/><path d="M3.5 4.6 V9.4"/><path d="M10.5 6.6 C10.5 9 3.5 7.6 3.5 9.4"/></g>';
/** A linha Git: ramo, "· N alterações" e a pílula do PR (altura 20). null quando não há o que dizer. */
function gitPiece(g, hue) {
    if (!g.branch && !g.changes && !g.pr)
        return null;
    var x = 0;
    var body = '';
    if (g.branch) {
        var b = (0, measure_1.fitText)(g.branch, 12, 500, 160);
        body += "<g transform=\"translate(0 3)\">".concat(BRANCH, "</g>") + (0, v4_1.txt)(20, 10, b, 12, 500, 'f-strong');
        x = 20 + Math.ceil((0, measure_1.textWidth)(b, 12, 500));
    }
    if (g.changes) {
        body += (0, v4_1.txt)(x + (x ? 6 : 0), 10, g.changes, 12, 400, 'f-sec');
        x += (x ? 6 : 0) + Math.ceil((0, measure_1.textWidth)(g.changes, 12, 400));
    }
    if (g.pr) {
        var pw = Math.ceil((0, measure_1.textWidth)(g.pr, 12, 500)) + 16;
        var px = x + (x ? 8 : 0);
        body += "<rect x=\"".concat(px, "\" width=\"").concat(pw, "\" height=\"20\" rx=\"10\" class=\"f-s3\"/>") + (0, v4_1.txt)(px + 8, 10, g.pr, 12, 500, 'f-sec');
        x = px + pw;
    }
    return { source: (0, v4_1.svg)(x, 20, body, hue), width: x, height: 20 };
}
// ---- peças soltas da faixa nativa ----
// O Desktop encolhe um SVG largo para caber (não corta): a faixa virou uma Box nativa com borda redonda e
// tinta translúcida, e só as peças de largura fixa são SVG (visto em 2026-11-15, a faixa larga saía minúscula).
/** A pílula de estado desta sessão (altura 28), com o contador âmbar antes dela na forma mínima. */
function pillPiece(o, hue) {
    var attention = o.status === 'precisa';
    var border = attention ? 's-a6' : o.status === 'pronta' ? 's-p6' : 's-b6';
    var labelColor = attention ? 'f-a11' : o.status === 'pronta' ? 'f-p11' : 'f-sec';
    var pillW = o.minimal ? 28 : Math.ceil(10 + 14 + 6 + (0, measure_1.textWidth)(o.statusLabel, 12, 500) + 10);
    var x = 0;
    var body = '';
    if (o.minimal && o.waiting > 0) {
        var c = String(o.waiting);
        var cw = Math.ceil(10 + 14 + 6 + (0, measure_1.textWidth)(c, 12, 500) + 10);
        body += "<rect x=\".5\" y=\".5\" width=\"".concat(cw - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 s-a6\"/>") + (0, v4_1.icon)('approve', 10, 7) + (0, v4_1.txt)(10 + 14 + 6, 14, c, 12, 500, 'f-a11');
        x = cw + 8;
    }
    body += "<rect x=\"".concat(x + 0.5, "\" y=\".5\" width=\"").concat(pillW - 1, "\" height=\"27\" rx=\"5.5\" class=\"f-s3 ").concat(border, "\"/>");
    var kind = statusIcon(o.status, o.waitingWhat);
    body += o.minimal ? (0, v4_1.icon)(kind, x + 7, 7) : (0, v4_1.icon)(kind, x + 10, 7) + (0, v4_1.txt)(x + 10 + 14 + 6, 14, o.statusLabel, 12, 500, labelColor);
    var w = x + pillW;
    return { source: (0, v4_1.svg)(w, 28, body, hue), width: w, height: 28 };
}
/**
 * Divisória de 1 × 16 na cor de borda do projeto (entre o número e o assunto), num SVG de 5 px de largura:
 * com 1 px o Desktop arredondava a imagem e a linha sumia (visto em 2026-11-15).
 */
function dividerPiece(hue) {
    return { source: (0, v4_1.svg)(5, 16, '<rect x="2" width="1" height="16" class="f-p6"/>', hue), width: 5, height: 16 };
}
/** O ícone de branch do Git, 14 × 14. */
function branchIconPiece(hue) {
    return { source: (0, v4_1.svg)(14, 14, BRANCH, hue), width: 14, height: 14 };
}
// ---- ícone e número soltos (painel) ----
function statusIconPiece(status, waitingWhat, hue) {
    var k = statusIcon(status, waitingWhat);
    return { source: (0, v4_1.svg)(14, 14, (0, v4_1.icon)(k, 0, 0), hue), width: 14, height: 14 };
}
function amberIconPiece(kind, hue) {
    return { source: (0, v4_1.svg)(14, 14, (0, v4_1.icon)(kind, 0, 0), hue), width: 14, height: 14 };
}
