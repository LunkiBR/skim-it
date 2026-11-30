"use strict";
// Reescreve o markdown de uma resposta para o próprio app desenhar: ## vira # (no Desktop, # é o
// único título nativo maior que o corpo; ## e ### saem do tamanho do corpo) e uma régua --- entra
// antes de cada ## que vem depois de texto. Não toca em nada dentro de cerca de código. Sem título
// # ou ##, devolve null: o app desenha como sempre.
Object.defineProperty(exports, "__esModule", { value: true });
exports.sections = sections;
// CommonMark: abertura de crase não leva crase na informação; fecho é só a cerca, do mesmo
// caractere e pelo menos do mesmo tamanho.
var OPEN = /^ {0,3}(?:(`{3,})[^`]*|(~{3,}).*)$/;
var CLOSE = /^ {0,3}(`{3,}|~{3,})[ \t]*$/;
// Título na coluna zero: título recuado costuma estar dentro de lista e fica onde está.
var HEADING = /^(#{1,2})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/;
var ANY_HEADING = /^ {0,3}#{1,6}(?:[ \t]|$)/;
var BREAK = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
var isBlank = function (line) { return line !== undefined && line.trim() === ''; };
function sections(text) {
    var _a, _b, _c, _d, _e;
    var out = [];
    var fence = null;
    var hasHeading = false;
    for (var _i = 0, _f = text.replace(/\r\n?/g, '\n').split('\n'); _i < _f.length; _i++) {
        var line = _f[_i];
        if (fence !== null) {
            var close_1 = (_a = line.match(CLOSE)) === null || _a === void 0 ? void 0 : _a[1];
            if (close_1 && close_1[0] === fence[0] && close_1.length >= fence.length)
                fence = null;
            out.push(line);
            continue;
        }
        var open_1 = line.match(OPEN);
        if (open_1) {
            fence = (_c = (_b = open_1[1]) !== null && _b !== void 0 ? _b : open_1[2]) !== null && _c !== void 0 ? _c : null;
            out.push(line);
            continue;
        }
        var heading = line.match(HEADING);
        if (!heading) {
            out.push(line);
            continue;
        }
        hasHeading = true;
        if (heading[1] === '##') {
            while (isBlank(out[out.length - 1]))
                out.pop();
            // A régua da seção substitui um --- que o texto já trazia logo antes dela; colado no texto é
            // sublinhado de título setext e fica.
            var isSetext = BREAK.test((_d = out[out.length - 1]) !== null && _d !== void 0 ? _d : '') && out.length > 1 && !isBlank(out[out.length - 2]);
            if (BREAK.test((_e = out[out.length - 1]) !== null && _e !== void 0 ? _e : '') && !isSetext) {
                out.pop();
                while (isBlank(out[out.length - 1]))
                    out.pop();
            }
            var previous = out[out.length - 1];
            // Sem régua no topo da resposta nem logo abaixo de outro título.
            if (previous !== undefined && !ANY_HEADING.test(previous) && !isSetext)
                out.push('', '---');
            if (out.length > 0)
                out.push('');
        }
        out.push('# ' + heading[2]);
    }
    return hasHeading ? out.join('\n') : null;
}
