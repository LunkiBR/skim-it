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
exports.away = exports.volta = void 0;
exports.voltaStart = voltaStart;
exports.voltaPrompt = voltaPrompt;
exports.voltaTurnStart = voltaTurnStart;
exports.voltaTurnComplete = voltaTurnComplete;
exports.voltaDismiss = voltaDismiss;
// Cartão de retorno (v0.4), parte de execução: guarda quando foi o seu último pedido e o que rodou
// depois dele sem você (notificação de tarefa, despertador, continuação automática). Sem modelo.
var claude_code_1 = require("claude-code");
// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
exports.volta = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'volta' }, { since: 0, turns: 0, files: 0, commits: 0, dismissed: false });
// Arquivos editados enquanto roda um turno que não é seu; o work.tsx alimenta no tool.call.
exports.away = { on: false, files: new Set() };
var OWNER = ['composer', 'bridge'];
var MEANWHILE = ['task-notification', 'scheduled-trigger', 'auto-continuation'];
var pending;
var counted = false;
function voltaStart($) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, claude_code_1.update)($, exports.volta, function (v) { return (__assign(__assign({}, v), { since: Date.now() })); })];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// Chamado em todo prompt.submit: um pedido seu zera o cartão; os outros só marcam o próximo turno.
function voltaPrompt($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var kind, text;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    kind = String((_b = (_a = e.origin) === null || _a === void 0 ? void 0 : _a.kind) !== null && _b !== void 0 ? _b : '');
                    text = String((_c = e.text) !== null && _c !== void 0 ? _c : '').trim();
                    if (!(OWNER.includes(kind) && text && !text.startsWith('/'))) return [3 /*break*/, 2];
                    pending = 'owner';
                    exports.away.files.clear();
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.volta, function () { return ({ since: Date.now(), turns: 0, files: 0, commits: 0, dismissed: false }); })];
                case 1:
                    _d.sent();
                    return [3 /*break*/, 3];
                case 2:
                    if (MEANWHILE.includes(kind))
                        pending = 'other';
                    _d.label = 3;
                case 3: return [2 /*return*/];
            }
        });
    });
}
function voltaTurnStart(e) {
    if (e.agentId !== undefined)
        return;
    counted = pending === 'other';
    exports.away.on = counted;
    pending = undefined;
}
function voltaTurnComplete($, e) {
    return __awaiter(this, void 0, void 0, function () {
        var since, out, commits_1, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (e.agentId !== undefined)
                        return [2 /*return*/];
                    exports.away.on = false;
                    if (!counted)
                        return [2 /*return*/];
                    counted = false;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 6, , 7]);
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.volta, function (v) { return (__assign(__assign({}, v), { turns: v.turns + 1, files: exports.away.files.size })); })];
                case 2:
                    _b.sent();
                    return [4 /*yield*/, (0, claude_code_1.read)($, exports.volta)];
                case 3:
                    since = (_b.sent()).since;
                    return [4 /*yield*/, $.process.run(['git', 'rev-list', '--count', '--since=' + new Date(since).toISOString(), 'HEAD'], { timeoutMs: 8000 })];
                case 4:
                    out = _b.sent();
                    commits_1 = out.exitCode === 0 ? Number(String(out.stdout).trim()) || 0 : 0;
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.volta, function (v) { return (__assign(__assign({}, v), { commits: commits_1 })); })];
                case 5:
                    _b.sent();
                    return [3 /*break*/, 7];
                case 6:
                    _a = _b.sent();
                    return [3 /*break*/, 7];
                case 7:
                    $.ui.invalidate('ui.render');
                    return [2 /*return*/];
            }
        });
    });
}
function voltaDismiss($) {
    return (0, claude_code_1.update)($, exports.volta, function (v) { return (__assign(__assign({}, v), { dismissed: true })); });
}
