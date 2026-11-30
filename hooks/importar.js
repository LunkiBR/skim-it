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
exports.importar = importar;
exports.aprovar = aprovar;
// `/skim-it importar` (v0.4): lê um conjunto limitado de arquivos da raiz, propõe `.claude/skim-it.json`
// em `.claude/skim-it.proposta.json` e, com `aprovar`, promove a proposta. Já existindo `.claude/skim-it.json`,
// só `aprovar!` o troca.
var i18n_1 = require("./i18n");
var importer_1 = require("./importer");
var project_1 = require("./project");
var MAX_BYTES = 200 * 1024;
var MAX_FILES = 30; // css e tokens
var MAX_DIRS = 400;
var SKIP = new Set(['node_modules', 'dist', 'build']);
var ROOT_FILES = ['tailwind.config.js', 'tailwind.config.ts', 'tailwind.config.cjs', 'tailwind.config.mjs', 'package.json', 'SKILL.md', 'README.md'];
var isStyle = function (name) { return (/\.css$/i.test(name) && !/\.min\.css$/i.test(name)) || /(^|\.)tokens\.json$/i.test(name); };
function collect($, root) {
    return __awaiter(this, void 0, void 0, function () {
        var files, ls, take, _i, _a, e, _b, _c, d, _d, _e, f, queue, styles, seen, _f, dir, depth, _g, _h, e, rel;
        var _this = this;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    files = [];
                    ls = function (rel) { return __awaiter(_this, void 0, void 0, function () {
                        var _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _b.trys.push([0, 2, , 3]);
                                    return [4 /*yield*/, $.fs.list(rel ? root + '/' + rel : root)];
                                case 1: return [2 /*return*/, _b.sent()];
                                case 2:
                                    _a = _b.sent();
                                    return [2 /*return*/, []];
                                case 3: return [2 /*return*/];
                            }
                        });
                    }); };
                    take = function (rel, size) { return __awaiter(_this, void 0, void 0, function () {
                        var _a, _b, _c, _d;
                        var _e;
                        return __generator(this, function (_f) {
                            switch (_f.label) {
                                case 0:
                                    if (size > MAX_BYTES)
                                        return [2 /*return*/];
                                    _f.label = 1;
                                case 1:
                                    _f.trys.push([1, 3, , 4]);
                                    _b = (_a = files).push;
                                    _e = { path: rel };
                                    _c = String;
                                    return [4 /*yield*/, $.fs.read(root + '/' + rel)];
                                case 2:
                                    _b.apply(_a, [(_e.text = _c.apply(void 0, [_f.sent()]), _e)]);
                                    return [3 /*break*/, 4];
                                case 3:
                                    _d = _f.sent();
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                    _i = 0;
                    return [4 /*yield*/, ls('')];
                case 1:
                    _a = _j.sent();
                    _j.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    e = _a[_i];
                    if (!(e.kind === 'file' && ROOT_FILES.includes(e.name))) return [3 /*break*/, 4];
                    return [4 /*yield*/, take(e.name, e.size)];
                case 3:
                    _j.sent();
                    _j.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    _b = 0;
                    return [4 /*yield*/, ls('.claude/skills')];
                case 6:
                    _c = _j.sent();
                    _j.label = 7;
                case 7:
                    if (!(_b < _c.length)) return [3 /*break*/, 13];
                    d = _c[_b];
                    if (d.kind !== 'dir')
                        return [3 /*break*/, 12];
                    _d = 0;
                    return [4 /*yield*/, ls('.claude/skills/' + d.name)];
                case 8:
                    _e = _j.sent();
                    _j.label = 9;
                case 9:
                    if (!(_d < _e.length)) return [3 /*break*/, 12];
                    f = _e[_d];
                    if (!(f.kind === 'file' && (f.name === 'SKILL.md' || f.name === 'README.md'))) return [3 /*break*/, 11];
                    return [4 /*yield*/, take('.claude/skills/' + d.name + '/' + f.name, f.size)];
                case 10:
                    _j.sent();
                    _j.label = 11;
                case 11:
                    _d++;
                    return [3 /*break*/, 9];
                case 12:
                    _b++;
                    return [3 /*break*/, 7];
                case 13:
                    queue = [['', 0]];
                    styles = 0;
                    seen = 0;
                    _j.label = 14;
                case 14:
                    if (!(queue.length > 0 && styles < MAX_FILES && seen < MAX_DIRS)) return [3 /*break*/, 21];
                    _f = queue.shift(), dir = _f[0], depth = _f[1];
                    _g = 0;
                    return [4 /*yield*/, ls(dir)];
                case 15:
                    _h = _j.sent();
                    _j.label = 16;
                case 16:
                    if (!(_g < _h.length)) return [3 /*break*/, 20];
                    e = _h[_g];
                    rel = dir ? dir + '/' + e.name : e.name;
                    if (!(e.kind === 'dir')) return [3 /*break*/, 17];
                    if (depth < 3 && !e.name.startsWith('.') && !SKIP.has(e.name))
                        queue.push([rel, depth + 1]);
                    return [3 /*break*/, 19];
                case 17:
                    if (!(e.kind === 'file' && isStyle(e.name) && styles < MAX_FILES)) return [3 /*break*/, 19];
                    styles++;
                    return [4 /*yield*/, take(rel, e.size)];
                case 18:
                    _j.sent();
                    _j.label = 19;
                case 19:
                    _g++;
                    return [3 /*break*/, 16];
                case 20:
                    seen++;
                    return [3 /*break*/, 14];
                case 21: return [2 /*return*/, files];
            }
        });
    });
}
function importar($, root) {
    return __awaiter(this, void 0, void 0, function () {
        var lang, refused, files, _a, config, evidence, has;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    refused = (0, importer_1.rootRefusal)(root, lang);
                    if (refused)
                        return [2 /*return*/, refused];
                    return [4 /*yield*/, collect($, root)];
                case 1:
                    files = _b.sent();
                    _a = (0, importer_1.proposeConfig)(files), config = _a.config, evidence = _a.evidence;
                    return [4 /*yield*/, $.fs.write(root + '/.claude/skim-it.proposta.json', JSON.stringify(config, null, 2) + '\n')];
                case 2:
                    _b.sent();
                    return [4 /*yield*/, $.fs.exists(root + '/.claude/skim-it.json').catch(function () { return false; })];
                case 3:
                    has = _b.sent();
                    return [2 /*return*/, [
                            (0, i18n_1.tr)(lang, 'imp.written', { n: files.length }),
                            JSON.stringify(config, null, 2),
                            evidence.length ? (0, i18n_1.tr)(lang, 'imp.evidence') + '\n' + evidence.map(function (l) { return '- ' + l; }).join('\n') : (0, i18n_1.tr)(lang, 'imp.noColor'),
                            has ? (0, i18n_1.tr)(lang, 'imp.exists') : (0, i18n_1.tr)(lang, 'imp.fresh'),
                        ].join('\n')];
            }
        });
    });
}
function aprovar($_1, root_1) {
    return __awaiter(this, arguments, void 0, function ($, root, force) {
        var lang, refused, _a, raw, _b, _c, _d, config, errors;
        if (force === void 0) { force = false; }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    lang = (0, i18n_1.getLang)();
                    refused = (0, importer_1.rootRefusal)(root, lang);
                    if (refused)
                        return [2 /*return*/, { ok: false, text: refused }];
                    _a = !force;
                    if (!_a) return [3 /*break*/, 2];
                    return [4 /*yield*/, $.fs.exists(root + '/.claude/skim-it.json').catch(function () { return false; })];
                case 1:
                    _a = (_e.sent());
                    _e.label = 2;
                case 2:
                    if (_a) {
                        return [2 /*return*/, { ok: false, text: (0, i18n_1.tr)(lang, 'imp.existsStop') }];
                    }
                    _e.label = 3;
                case 3:
                    _e.trys.push([3, 5, , 6]);
                    _b = String;
                    return [4 /*yield*/, $.fs.read(root + '/.claude/skim-it.proposta.json')];
                case 4:
                    raw = _b.apply(void 0, [_e.sent()]);
                    return [3 /*break*/, 6];
                case 5:
                    _c = _e.sent();
                    return [2 /*return*/, { ok: false, text: (0, i18n_1.tr)(lang, 'imp.noProposal') }];
                case 6:
                    _d = (0, project_1.parseConfig)(raw, lang), config = _d.config, errors = _d.errors;
                    if (!config)
                        return [2 /*return*/, { ok: false, text: (0, i18n_1.tr)(lang, 'imp.invalid', { errs: errors.join('; ') }) }];
                    return [4 /*yield*/, $.fs.write(root + '/.claude/skim-it.json', JSON.stringify(config, null, 2) + '\n')];
                case 7:
                    _e.sent();
                    return [2 /*return*/, { ok: true, text: (0, i18n_1.tr)(lang, 'imp.saved') }];
            }
        });
    });
}
