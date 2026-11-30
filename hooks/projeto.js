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
exports.configProblem = exports.projeto = void 0;
exports.loadProject = loadProject;
exports.lookFor = lookFor;
// Cor por projeto (v0.4), parte de execução: acha a raiz, lê `.claude/skim-it.json` e guarda matiz,
// acento, intensidade e tipo da sessão. A lógica pura está em project.ts e lookgen.ts.
var claude_code_1 = require("claude-code");
var cache_1 = require("./cache");
var fleet_1 = require("./fleet");
var fleetcore_1 = require("./fleetcore");
var lookgen_1 = require("./lookgen");
var i18n_1 = require("./i18n");
var look_1 = require("./look");
var project_1 = require("./project");
// O engine lê as referências dos atoms no código-fonte: plugin e key têm de ser literais.
exports.projeto = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'projeto' }, { root: '', hue: look_1.SCENE_HUE, tipo: 'projeto', hasConfig: false });
var rootCache = { cwd: '', root: '' };
var configNote = '';
/** Por que o skim-it.json não valeu, ou vazio. */
var configProblem = function () { return configNote; };
exports.configProblem = configProblem;
function loadProject($) {
    return __awaiter(this, void 0, void 0, function () {
        var cwd, _a, root, config, r, _b, _c, _d, own, v, _e, neutral, area, state_1, _f;
        var _g;
        var _h, _j, _k;
        return __generator(this, function (_l) {
            switch (_l.label) {
                case 0:
                    _l.trys.push([0, 13, , 14]);
                    _a = String;
                    return [4 /*yield*/, $.session.cwd()];
                case 1:
                    cwd = _a.apply(void 0, [_l.sent()]);
                    if (!(rootCache.cwd !== cwd)) return [3 /*break*/, 3];
                    _g = { cwd: cwd };
                    return [4 /*yield*/, (0, fleet_1.rootOf)($, cwd)];
                case 2:
                    rootCache = (_g.root = _l.sent(), _g);
                    _l.label = 3;
                case 3:
                    root = rootCache.root;
                    config = null;
                    configNote = '';
                    _l.label = 4;
                case 4:
                    _l.trys.push([4, 6, , 7]);
                    _b = project_1.parseConfig;
                    _c = String;
                    return [4 /*yield*/, $.fs.read(root + '/.claude/skim-it.json')];
                case 5:
                    r = _b.apply(void 0, [_c.apply(void 0, [_l.sent()]), (0, i18n_1.getLang)()]);
                    config = r.config;
                    if (!config)
                        configNote = (0, i18n_1.tr)((0, i18n_1.getLang)(), 'cfg.invalid', { err: String(r.errors[0]) });
                    return [3 /*break*/, 7];
                case 6:
                    _d = _l.sent();
                    return [3 /*break*/, 7];
                case 7:
                    own = void 0;
                    _l.label = 8;
                case 8:
                    _l.trys.push([8, 10, , 11]);
                    return [4 /*yield*/, $.store.get((0, project_1.colorKey)(root))];
                case 9:
                    v = _l.sent();
                    if (typeof v === 'number' && Number.isFinite(v))
                        own = ((v % 360) + 360) % 360;
                    return [3 /*break*/, 11];
                case 10:
                    _e = _l.sent();
                    return [3 /*break*/, 11];
                case 11:
                    neutral = own === undefined && (0, fleetcore_1.isScratch)(cwd) && !config;
                    area = (0, project_1.areaFor)(config, (_h = (0, project_1.relPath)(root, cwd)) !== null && _h !== void 0 ? _h : '');
                    state_1 = {
                        root: root,
                        hue: own !== null && own !== void 0 ? own : (neutral ? look_1.SCENE_HUE : (0, project_1.projectHue)(config, root)),
                        tipo: (_j = config === null || config === void 0 ? void 0 : config.tipo) !== null && _j !== void 0 ? _j : 'projeto',
                        hasConfig: config !== null,
                    };
                    // O acento da marca é uma cor exata, de outro matiz: com escolha própria o acento sai do matiz escolhido.
                    if (((_k = config === null || config === void 0 ? void 0 : config.marca) === null || _k === void 0 ? void 0 : _k.primaria) && own === undefined)
                        state_1.accent = config.marca.primaria;
                    if (area)
                        state_1.intensidade = area.intensidade;
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.projeto, function () { return state_1; })];
                case 12:
                    _l.sent();
                    return [3 /*break*/, 14];
                case 13:
                    _f = _l.sent();
                    return [3 /*break*/, 14];
                case 14: return [2 /*return*/];
            }
        });
    });
}
var cache = new Map();
/** Look do projeto, guardado por matiz, intensidade e acento. */
function lookFor(s) {
    var key = [s.hue, s.intensidade, s.accent].join('|');
    return (0, cache_1.memo)(cache, key, function () { return (0, lookgen_1.projectLook)(s.hue, { intensidade: s.intensidade, accentHex: s.accent }); }, 20);
}
