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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tipografia = exports.SECTIONS_PROMPT = void 0;
exports.typography = typography;
// Tipografia da resposta (v0.1): títulos # e ## um degrau acima do corpo e a régua nativa (---)
// antes de cada ##. O próprio app desenha a resposta inteira, com o texto reescrito (blocks.ts): no
// Desktop o desenho nativo de uma mensagem aparece uma vez só por árvore (um segundo `next` some), e o
// Markdown de um mod tem entrelinha menor, fica 5 px à esquerda e não desenha a régua (vistos em
// 2026-11-15). Tamanho, entrelinha, margem, tabelas, código e links ficam os do app.
// Arquivo próprio porque o engine só aceita `$` passado a função declarada ou importada pelo nome:
// work.tsx a importa daqui em vez de recebê-la por parâmetro.
var claude_code_1 = require("claude-code");
var blocks_1 = require("./blocks");
// Com a tipografia ligada no Desktop, esta nota vai ao lado de cada pedido (register.tsx, prompt.submit)
// para o modelo escrever em seções (pedido de 2026-11-15: respostas sempre estruturadas).
// Resposta curta fica sem título.
exports.SECTIONS_PROMPT = [
    '# Reply structure (skim-it)',
    'The person reads your replies in Claude Code Desktop with the skim-it typography on: it draws each `##` heading one step above the body and a rule between sections, so a structured reply can be scanned at a glance.',
    'When a reply has more than one part or runs past a short paragraph, open with a one-sentence answer or summary, then give each part a `##` heading of a few words and put its body below in short paragraphs, lists or tables.',
    'Use `###` only inside a section and never `#`. A short reply (a direct answer of a sentence or two) stays without headings.',
    'Keep writing in the language the person writes in; this note is in English only to be short.',
].join('\n');
// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
exports.tipografia = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'tipografia' }, false);
function typography($, e, next) {
    return __awaiter(this, void 0, void 0, function () {
        var isOn, text;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.read)($, exports.tipografia)];
                case 1:
                    isOn = _c.sent();
                    if (e.surface !== 'desktop' || !isOn)
                        return [2 /*return*/, next(e)];
                    text = (0, blocks_1.sections)(String((_b = (_a = e.props) === null || _a === void 0 ? void 0 : _a.text) !== null && _b !== void 0 ? _b : ''));
                    return [2 /*return*/, next(text === null ? e : __assign(__assign({}, e), { props: __assign(__assign({}, e.props), { text: text }) }))];
            }
        });
    });
}
