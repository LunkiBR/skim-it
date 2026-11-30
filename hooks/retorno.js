"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showReturn = exports.endsAsking = exports.RETURN_MS = void 0;
exports.returnLine = returnLine;
var fleetcore_1 = require("./fleetcore");
var i18n_1 = require("./i18n");
exports.RETURN_MS = 10 * fleetcore_1.MIN;
/** A resposta termina em pergunta (aceita fecha-aspas e negrito depois do "?"). */
var endsAsking = function (answer) { return /\?[\s*_)"'”»]*$/.test(answer.trim()); };
exports.endsAsking = endsAsking;
/** Mais de 10 min desde o seu último pedido, algum turno rodou sem você e o cartão não foi dispensado. */
var showReturn = function (v, now) { return !v.dismissed && v.turns > 0 && now - v.since > exports.RETURN_MS; };
exports.showReturn = showReturn;
/** "Enquanto você estava fora (37 min): 3 turnos · 5 arquivos · 2 commits"; partes zeradas somem. */
function returnLine(v, now, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var parts = [(0, i18n_1.cnt)(lang, v.turns, 'turn')];
    if (v.files > 0)
        parts.push((0, i18n_1.cnt)(lang, v.files, 'file'));
    if (v.commits > 0)
        parts.push((0, i18n_1.cnt)(lang, v.commits, 'commit'));
    return (0, i18n_1.tr)(lang, 'back.line', { ago: (0, fleetcore_1.ago)(now - v.since), parts: parts.join(' · ') });
}
