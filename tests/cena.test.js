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
// O fundo não pisca: repouso só depois de 5 s sem turno e sem agente em segundo plano, e o amarelo do
// pedido de permissão só depois de 5 s aberto (o classificador do modo automático decide antes).
// Rodar: claude plugin test .
var testing_1 = require("claude-code/testing");
var ALT = { idle: /^Fundo fosco na cor/, working: /trabalhando$/, waiting: /espera você$/ };
function engine(on, agents) {
    if (agents === void 0) { agents = []; }
    on('store.get', function () { return ({ value: undefined }); });
    on('agent.list', function () { return ({ value: agents }); });
    on('env.get', function () { return ({ value: undefined }); });
    on('turn.start', function (_, e) { return ({ turnId: e.turnId }); });
    on('turn.complete', function () { return ({ text: '' }); });
    return testing_1.mock.clock(on, { now: 1000000 });
}
function scene($) {
    return __awaiter(this, void 0, void 0, function () {
        var ui, alt, _a;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, $.ui.mount({ plugin: 'skim-it', surface: 'desktop', component: 'Backdrop', requestId: 'fundo', props: { plugin: 'skim-it', scene: 'skim-it-fosco' } })];
                case 1:
                    ui = _c.sent();
                    _a = String;
                    return [4 /*yield*/, ui.find({ type: 'Svg' })];
                case 2:
                    alt = _a.apply(void 0, [(_b = (_c.sent())) === null || _b === void 0 ? void 0 : _b.props.alt]);
                    return [4 /*yield*/, ui.unmount()];
                case 3:
                    _c.sent();
                    return [2 /*return*/, alt];
            }
        });
    });
}
var start = function ($, turnId) { return $.turn.start({ text: '', turnId: turnId }); };
var done = function ($, turnId) { return $.turn.complete({ answer: 'ok', durationMs: 1000, isAborted: false, turnId: turnId, reason: 'answer' }); };
(0, testing_1.test)('o turno curto que a notificação abre logo depois não pisca o repouso', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var clock, _a, _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                clock = engine(on);
                return [4 /*yield*/, start($, 't1')];
            case 1:
                _e.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 2:
                _a.apply(void 0, [_e.sent()]).toMatch(ALT.working);
                return [4 /*yield*/, done($, 't1')];
            case 3:
                _e.sent();
                return [4 /*yield*/, clock.advance(2000)];
            case 4:
                _e.sent();
                _b = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 5:
                _b.apply(void 0, [_e.sent()]).toMatch(ALT.working);
                return [4 /*yield*/, start($, 't2')];
            case 6:
                _e.sent();
                return [4 /*yield*/, clock.advance(1000)];
            case 7:
                _e.sent();
                return [4 /*yield*/, done($, 't2')];
            case 8:
                _e.sent();
                return [4 /*yield*/, clock.advance(4000)];
            case 9:
                _e.sent();
                _c = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 10:
                _c.apply(void 0, [_e.sent()]).toMatch(ALT.working);
                return [4 /*yield*/, clock.advance(1500)];
            case 11:
                _e.sent();
                _d = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 12:
                _d.apply(void 0, [_e.sent()]).toMatch(ALT.idle);
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('com agente em segundo plano, o fim do turno não vira repouso', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var agents, clock, _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                agents = [{ id: 'a1', status: 'running' }];
                clock = engine(on, agents);
                return [4 /*yield*/, start($, 't1')];
            case 1:
                _c.sent();
                return [4 /*yield*/, done($, 't1')];
            case 2:
                _c.sent();
                return [4 /*yield*/, clock.advance(20000)];
            case 3:
                _c.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 4:
                _a.apply(void 0, [_c.sent()]).toMatch(ALT.working);
                // O agente termina e a notificação abre um turno; no fim dele já não há nada rodando.
                agents.length = 0;
                return [4 /*yield*/, start($, 't2')];
            case 5:
                _c.sent();
                return [4 /*yield*/, done($, 't2')];
            case 6:
                _c.sent();
                return [4 /*yield*/, clock.advance(5500)];
            case 7:
                _c.sent();
                _b = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 8:
                _b.apply(void 0, [_c.sent()]).toMatch(ALT.idle);
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('o pedido de permissão só acende o amarelo depois de 5 s aberto', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var clock, _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                clock = engine(on);
                on('tool.check', function () { return ({ decision: 'ask' }); });
                return [4 /*yield*/, start($, 't1')];
            case 1:
                _c.sent();
                return [4 /*yield*/, $.tool.check({ tool: 'Bash', input: { command: 'ls' } })];
            case 2:
                _c.sent();
                return [4 /*yield*/, clock.advance(4500)];
            case 3:
                _c.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 4:
                _a.apply(void 0, [_c.sent()]).toMatch(ALT.working);
                return [4 /*yield*/, clock.advance(1000)];
            case 5:
                _c.sent();
                _b = testing_1.expect;
                return [4 /*yield*/, scene($)];
            case 6:
                _b.apply(void 0, [_c.sent()]).toMatch(ALT.waiting);
                return [2 /*return*/];
        }
    });
}); });
