"use strict";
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
// Linha de trabalho na densidade compacta: no Desktop ela vai acima da resposta final e nenhuma linha do
// turno some (o Desktop desenha grupos e resumos que o mod não alcança); no terminal o turno recolhe.
// Rodar: claude plugin test .
var testing_1 = require("claude-code/testing");
var ANSWER = 'Pronto: a linha fica acima da resposta.';
var NARRATION = 'Vou rodar os testes antes de responder.';
var TURN = {
    durationMs: 54000,
    steps: 6,
    failures: 0,
    files: 0,
    items: ['r:msg_narracao-t0', 'u:toolu_1'],
    first: 'r:msg_narracao-t0',
    final: ANSWER,
    log: [{ kind: 'tool', tool: 'Bash', gist: 'npm test', failed: false }],
};
// O que o engine responderia: um turno terminado, densidade compacta, tipografia desligada.
function engine(on) {
    var state = { turns: { t1: TURN }, densidade: 'compacto', tipografia: false, open: [] };
    on('state.get', function (_, e, next) { return (e.key in state ? { value: { value: state[e.key], version: 1 } } : next(e)); });
    on('store.get', function () { return ({ value: undefined }); });
    on('agent.list', function () { return ({ value: [] }); });
    on('env.get', function () { return ({ value: undefined }); });
    var drawn = [];
    // Este hook está no lugar do app: desenha o texto que recebe.
    on('ui.render', function ($, e) {
        drawn.push(String(e.props.text));
        var Text = $.ui.resolve(e).Text;
        return <Text>{'app: ' + String(e.props.text)}</Text>;
    });
    return drawn;
}
var message = function (surface, requestId, text) {
    return ({ plugin: 'skim-it', surface: surface, component: 'AssistantMessage', requestId: requestId, props: { text: text, isFirstOfReply: true } });
};
(0, testing_1.test)('no Desktop, a linha do turno vai acima da resposta final', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var drawn, ui, line;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                drawn = engine(on);
                return [4 /*yield*/, $.ui.mount(message('desktop', 'msg_resposta-t0', ANSWER))];
            case 1:
                ui = _a.sent();
                return [4 /*yield*/, ui.find({ type: 'Button' })];
            case 2:
                line = _a.sent();
                (0, testing_1.expect)(String(line === null || line === void 0 ? void 0 : line.props.label)).toMatch(/54s · 6/);
                (0, testing_1.expect)(drawn).toEqual([ANSWER]);
                return [4 /*yield*/, ui.unmount()];
            case 3:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('no Desktop, a narração do turno fica como o app desenha', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var drawn, ui, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                drawn = engine(on);
                return [4 /*yield*/, $.ui.mount(message('desktop', 'msg_narracao-t0', NARRATION))];
            case 1:
                ui = _b.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, ui.find({ type: 'Button' })];
            case 2:
                _a.apply(void 0, [_b.sent()]).toBeUndefined();
                (0, testing_1.expect)(drawn).toEqual([NARRATION]);
                return [4 /*yield*/, ui.unmount()];
            case 3:
                _b.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('no terminal, a narração vira a linha do turno', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var drawn, ui, _a, _b;
    var _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                drawn = engine(on);
                return [4 /*yield*/, $.ui.mount(message('terminal', 'msg_narracao-t0', NARRATION))];
            case 1:
                ui = _d.sent();
                _a = testing_1.expect;
                _b = String;
                return [4 /*yield*/, ui.find({ type: 'Button' })];
            case 2:
                _a.apply(void 0, [_b.apply(void 0, [(_c = (_d.sent())) === null || _c === void 0 ? void 0 : _c.props.label])]).toMatch(/54s · 6/);
                (0, testing_1.expect)(drawn).toEqual([]);
                return [4 /*yield*/, ui.unmount()];
            case 3:
                _d.sent();
                return [2 /*return*/];
        }
    });
}); });
