"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.topicPrompt = topicPrompt;
exports.cleanTopic = cleanTopic;
// Assunto automático da sessão (portado do retopic/clean do session-hue): só o texto, sem `$`.
var i18n_1 = require("./i18n");
// before: assunto atual; asked: último pedido; did: o que a sessão fez e respondeu.
function topicPrompt(before, asked, did, lang) {
    if (did === void 0) { did = ''; }
    if (lang === void 0) { lang = 'pt'; }
    return ((0, i18n_1.tr)(lang, 'topic.head') + '\n' + (0, i18n_1.tr)(lang, 'topic.current', { v: before || (0, i18n_1.tr)(lang, 'topic.none') }) +
        '\n' + (0, i18n_1.tr)(lang, 'topic.asked', { v: asked.slice(0, 600) }) +
        (did ? '\n' + (0, i18n_1.tr)(lang, 'topic.did', { v: did.slice(0, 900) }) : '') +
        '\n' + (0, i18n_1.tr)(lang, 'topic.tail'));
}
// Primeira linha da resposta do modelo, sem aspas nem ponto final, minúscula, até 40 letras.
function cleanTopic(text) {
    var _a;
    return ((_a = text.split('\n')[0]) !== null && _a !== void 0 ? _a : '')
        .trim()
        .replace(/^["'`]+|["'`.]+$/g, '')
        .toLowerCase()
        .slice(0, 40);
}
