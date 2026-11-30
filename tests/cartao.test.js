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
// O cartão de ajustes desenha um botão por cor (e Automática) e a escolha do projeto vem do store.
// Rodar: claude plugin test .
var testing_1 = require("claude-code/testing");
var ROOT = 'C:/Projetos/exemplo';
var CORES = ['Verde-água', 'Ciano', 'Azul-céu', 'Azul', 'Índigo', 'Violeta', 'Roxo', 'Magenta', 'Rosa', 'Automática'];
function engine(on, own) {
    on('state.get', function (_, e, next) {
        return e.key === 'projeto' ? { value: { value: { root: ROOT, hue: 270, tipo: 'projeto', hasConfig: false }, version: 1 } } : next(e);
    });
    on('store.get', function (_, e) { return ({ value: e.key === 'cor:' + ROOT ? own : undefined }); });
    on('agent.list', function () { return ({ value: [] }); });
}
function card($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, $.ui.mount({ plugin: 'skim-it', surface: 'desktop', component: 'Placed', requestId: 'cartao', props: { plugin: 'skim-it', id: 'skim-it-ajustes', bodyColumns: 120 } })];
        });
    });
}
// `find` filtra pelo texto do botão (o filtro por props não separa um botão de outro).
var button = function (ui, label) { return ui.find({ type: 'Button', text: new RegExp('^' + label + '$') }); };
(0, testing_1.test)('o cartão tem um botão por cor, com o nome', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var ui, _i, CORES_1, label, _a;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                engine(on);
                return [4 /*yield*/, card($)];
            case 1:
                ui = _c.sent();
                _i = 0, CORES_1 = CORES;
                _c.label = 2;
            case 2:
                if (!(_i < CORES_1.length)) return [3 /*break*/, 5];
                label = CORES_1[_i];
                _a = testing_1.expect;
                return [4 /*yield*/, button(ui, label)];
            case 3:
                _a.apply(void 0, [(_b = (_c.sent())) === null || _b === void 0 ? void 0 : _b.text, label]).toBe(label);
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5: return [4 /*yield*/, ui.unmount()];
            case 6:
                _c.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('sem escolha, só Automática é o botão cheio', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var ui, _a, _b;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                engine(on);
                return [4 /*yield*/, card($)];
            case 1:
                ui = _e.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Automática')];
            case 2:
                _a.apply(void 0, [(_c = (_e.sent())) === null || _c === void 0 ? void 0 : _c.props.variant]).toBe('primary');
                _b = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Índigo')];
            case 3:
                _b.apply(void 0, [(_d = (_e.sent())) === null || _d === void 0 ? void 0 : _d.props.variant]).toBe('secondary');
                return [4 /*yield*/, ui.unmount()];
            case 4:
                _e.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('com uma cor escolhida, só o botão dela é o cheio', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var ui, _a, _b, _c;
    var _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                engine(on, 270);
                return [4 /*yield*/, card($)];
            case 1:
                ui = _g.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Índigo')];
            case 2:
                _a.apply(void 0, [(_d = (_g.sent())) === null || _d === void 0 ? void 0 : _d.props.variant]).toBe('primary');
                _b = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Azul')];
            case 3:
                _b.apply(void 0, [(_e = (_g.sent())) === null || _e === void 0 ? void 0 : _e.props.variant]).toBe('secondary');
                _c = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Automática')];
            case 4:
                _c.apply(void 0, [(_f = (_g.sent())) === null || _f === void 0 ? void 0 : _f.props.variant]).toBe('secondary');
                return [4 /*yield*/, ui.unmount()];
            case 5:
                _g.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('a arte do fundo: Nebulosa por padrão, e um clique em Correntes guarda a escolha', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var saved, ui, _a, _b, _c;
    var _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                engine(on);
                saved = [];
                on('store.set', function (_, e) {
                    saved.push([e.key, e.value]);
                    return { value: undefined };
                });
                return [4 /*yield*/, card($)];
            case 1:
                ui = _g.sent();
                _a = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Nebulosa')];
            case 2:
                _a.apply(void 0, [(_d = (_g.sent())) === null || _d === void 0 ? void 0 : _d.props.variant]).toBe('primary');
                _b = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Correntes')];
            case 3:
                _b.apply(void 0, [(_e = (_g.sent())) === null || _e === void 0 ? void 0 : _e.props.variant]).not.toBe('primary');
                _c = testing_1.expect;
                return [4 /*yield*/, button(ui, 'Nenhuma')];
            case 4:
                _c.apply(void 0, [(_f = (_g.sent())) === null || _f === void 0 ? void 0 : _f.text]).toBe('Nenhuma');
                return [4 /*yield*/, $.ui.press({ plugin: 'skim-it', key: 'skim-c-arte-correntes', surface: 'desktop' })];
            case 5:
                _g.sent();
                (0, testing_1.expect)(saved).toContainEqual(['fundoArte', 'correntes']);
                return [4 /*yield*/, ui.unmount()];
            case 6:
                _g.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('um clique numa cor guarda a escolha do projeto e refaz o look', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var saved, looks, ui;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                engine(on);
                saved = [];
                looks = 0;
                on('store.set', function (_, e) {
                    saved.push([e.key, e.value]);
                    return { value: undefined };
                });
                on('session.cwd', function () { return ({ value: ROOT }); });
                on('process.run', function () { return ({ value: { exitCode: 1, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }); });
                on('fs.read', function () {
                    throw new Error('sem arquivo');
                });
                on('session.surfaces', function () { return ({ value: ['desktop'] }); });
                on('ui.toast', function (_, e) {
                    throw new Error('toast: ' + JSON.stringify(e));
                });
                on('theme.set', function () {
                    looks++;
                    return { value: { isDrawn: true, reason: '', requestId: 'tema' } };
                });
                return [4 /*yield*/, card($)];
            case 1:
                ui = _a.sent();
                return [4 /*yield*/, $.ui.press({ plugin: 'skim-it', key: 'skim-c-cor-270', surface: 'desktop' })];
            case 2:
                _a.sent();
                (0, testing_1.expect)(saved).toContainEqual(['cor:' + ROOT, 270]);
                (0, testing_1.expect)(looks).toBeGreaterThan(0);
                return [4 /*yield*/, $.ui.press({ plugin: 'skim-it', key: 'skim-c-cor-auto', surface: 'desktop' })];
            case 3:
                _a.sent();
                (0, testing_1.expect)(saved).toContainEqual(['cor:' + ROOT, 'auto']);
                return [4 /*yield*/, ui.unmount()];
            case 4:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
