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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GIT_EVERY_MS = exports.git = void 0;
exports.loadGit = loadGit;
exports.loadGitDetail = loadGitDetail;
// Git desta sessão (v0.3), parte de execução: branch, alterações, adiantado/atrasado e o PR (gh).
// Portado do loadGit do session-hue; as partes puras estão em gitinfo.ts. Cada comando falha sozinho.
var claude_code_1 = require("claude-code");
var gitinfo_1 = require("./gitinfo");
exports.git = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'git' }, null);
var gitDetalhe = (0, claude_code_1.atom)({ plugin: 'skim-it', key: 'gitDetalhe' }, null);
exports.GIT_EVERY_MS = 30000;
var PR_EVERY_MS = 120000;
var busy = false;
var lastPrAt = 0;
var lastBranch = '';
function loadGit($) {
    return __awaiter(this, void 0, void 0, function () {
        var run, before, branch, _a, _b, remote, _c, def, base, stat, _d, loose, sync, info_1, now, raw, pr, _e;
        var _this = this;
        var _f, _g, _h;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    if (busy)
                        return [2 /*return*/];
                    busy = true;
                    _j.label = 1;
                case 1:
                    _j.trys.push([1, 21, 22, 23]);
                    run = function (argv_1) {
                        var args_1 = [];
                        for (var _i = 1; _i < arguments.length; _i++) {
                            args_1[_i - 1] = arguments[_i];
                        }
                        return __awaiter(_this, __spreadArray([argv_1], args_1, true), void 0, function (argv, timeoutMs) {
                            var out, _a;
                            if (timeoutMs === void 0) { timeoutMs = 8000; }
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        _b.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, $.process.run(argv, { timeoutMs: timeoutMs })];
                                    case 1:
                                        out = _b.sent();
                                        return [2 /*return*/, out.exitCode === 0 ? String(out.stdout).trim() : ''];
                                    case 2:
                                        _a = _b.sent();
                                        return [2 /*return*/, ''];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        });
                    };
                    return [4 /*yield*/, run(['git', 'rev-parse', '--is-inside-work-tree'])];
                case 2:
                    if (!((_j.sent()) !== 'true')) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, claude_code_1.update)($, exports.git, function () { return null; })];
                case 3:
                    _j.sent();
                    return [2 /*return*/];
                case 4: return [4 /*yield*/, (0, claude_code_1.read)($, exports.git)];
                case 5:
                    before = (_j.sent());
                    return [4 /*yield*/, run(['git', 'branch', '--show-current'])];
                case 6:
                    _a = (_j.sent());
                    if (_a) return [3 /*break*/, 8];
                    _b = 'HEAD@';
                    return [4 /*yield*/, run(['git', 'rev-parse', '--short', 'HEAD'])];
                case 7:
                    _a = _b + (_j.sent());
                    _j.label = 8;
                case 8:
                    branch = _a;
                    _c = gitinfo_1.parseRemote;
                    return [4 /*yield*/, run(['git', 'remote', 'get-url', 'origin'])];
                case 9:
                    remote = _c.apply(void 0, [_j.sent()]);
                    return [4 /*yield*/, run(['git', 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])];
                case 10:
                    def = _j.sent();
                    base = 'HEAD';
                    if (!(def !== '' && branch === def.replace(/^origin\//, ''))) return [3 /*break*/, 12];
                    return [4 /*yield*/, run(['git', 'rev-parse', '--verify', '@{upstream}'])];
                case 11:
                    base = (_j.sent()) || 'HEAD';
                    return [3 /*break*/, 14];
                case 12:
                    if (!def) return [3 /*break*/, 14];
                    return [4 /*yield*/, run(['git', 'merge-base', 'HEAD', def])];
                case 13:
                    base = (_j.sent()) || 'HEAD';
                    _j.label = 14;
                case 14:
                    _d = gitinfo_1.parseShortstat;
                    return [4 /*yield*/, run(['git', 'diff', '--shortstat', base], 15000)];
                case 15:
                    stat = _d.apply(void 0, [_j.sent()]);
                    return [4 /*yield*/, run(['git', 'ls-files', '--others', '--exclude-standard'], 10000)];
                case 16:
                    loose = (_j.sent()).split('\n').filter(Boolean);
                    return [4 /*yield*/, run(['git', 'rev-list', '--left-right', '--count', '@{upstream}...HEAD'])];
                case 17:
                    sync = (_j.sent()).split(/\s+/);
                    info_1 = {
                        repo: remote,
                        branch: branch,
                        files: stat.files + loose.length,
                        add: stat.add,
                        del: stat.del,
                        behind: Number((_f = sync[0]) !== null && _f !== void 0 ? _f : 0) || 0,
                        ahead: Number((_g = sync[1]) !== null && _g !== void 0 ? _g : 0) || 0,
                    };
                    now = Date.now();
                    if ((before === null || before === void 0 ? void 0 : before.pr) && before.branch === branch)
                        info_1.pr = before.pr;
                    if (!(remote && (now - lastPrAt >= PR_EVERY_MS || branch !== lastBranch))) return [3 /*break*/, 19];
                    lastPrAt = now;
                    lastBranch = branch;
                    return [4 /*yield*/, run(['gh', 'pr', 'view', '--json', 'number,state,isDraft,statusCheckRollup'], 20000)];
                case 18:
                    raw = _j.sent();
                    if (raw) {
                        try {
                            pr = JSON.parse(raw);
                            info_1.pr = { num: Number(pr.number), state: String((_h = pr.state) !== null && _h !== void 0 ? _h : ''), draft: pr.isDraft === true, ci: (0, gitinfo_1.ciOf)(pr.statusCheckRollup) };
                        }
                        catch (_k) {
                            info_1.pr = undefined;
                        }
                    }
                    else
                        info_1.pr = undefined;
                    _j.label = 19;
                case 19: return [4 /*yield*/, (0, claude_code_1.update)($, exports.git, function () { return info_1; })];
                case 20:
                    _j.sent();
                    $.ui.invalidate('ui.render');
                    return [3 /*break*/, 23];
                case 21:
                    _e = _j.sent();
                    return [3 /*break*/, 23];
                case 22:
                    busy = false;
                    return [7 /*endfinally*/];
                case 23: return [2 /*return*/];
            }
        });
    });
}
// Detalhe do painel do Git: arquivos alterados, branches recentes e PRs (gh). Só roda quando o painel abre.
var detailBusy = false;
function loadGitDetail($) {
    return __awaiter(this, void 0, void 0, function () {
        var run, files_1, _a, branches_1, _b, fields, list_1, mine_1, _c;
        var _this = this;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (detailBusy)
                        return [2 /*return*/];
                    detailBusy = true;
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 10, 11, 12]);
                    run = function (argv_1) {
                        var args_1 = [];
                        for (var _i = 1; _i < arguments.length; _i++) {
                            args_1[_i - 1] = arguments[_i];
                        }
                        return __awaiter(_this, __spreadArray([argv_1], args_1, true), void 0, function (argv, timeoutMs) {
                            var out, _a;
                            if (timeoutMs === void 0) { timeoutMs = 10000; }
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        _b.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, $.process.run(argv, { timeoutMs: timeoutMs })];
                                    case 1:
                                        out = _b.sent();
                                        return [2 /*return*/, { ok: out.exitCode === 0, text: out.exitCode === 0 ? String(out.stdout) : '' }];
                                    case 2:
                                        _a = _b.sent();
                                        return [2 /*return*/, { ok: false, text: '' }];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        });
                    };
                    return [4 /*yield*/, run(['git', 'rev-parse', '--is-inside-work-tree'])];
                case 2:
                    if (!((_d.sent()).text.trim() !== 'true')) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, claude_code_1.update)($, gitDetalhe, function () { return ({ files: [], branches: [], prs: [], gh: false }); })];
                case 3:
                    _d.sent();
                    return [2 /*return*/];
                case 4:
                    _a = gitinfo_1.parseStatus;
                    return [4 /*yield*/, run(['git', 'status', '--porcelain=v1'])];
                case 5:
                    files_1 = _a.apply(void 0, [(_d.sent()).text]);
                    _b = gitinfo_1.parseBranches;
                    return [4 /*yield*/, run(['git', 'for-each-ref', '--sort=-committerdate', '--count=6', '--format=%(refname:short)%09%(committerdate:relative)%09%(HEAD)', 'refs/heads'])];
                case 6:
                    branches_1 = _b.apply(void 0, [(_d.sent()).text]);
                    fields = 'number,title,state,isDraft,headRefName,url,statusCheckRollup';
                    return [4 /*yield*/, run(['gh', 'pr', 'list', '--limit', '6', '--json', fields], 20000)];
                case 7:
                    list_1 = _d.sent();
                    return [4 /*yield*/, run(['gh', 'pr', 'view', '--json', fields], 20000)];
                case 8:
                    mine_1 = _d.sent();
                    return [4 /*yield*/, (0, claude_code_1.update)($, gitDetalhe, function () { return ({ files: files_1, branches: branches_1, prs: (0, gitinfo_1.parsePrs)(list_1.text), current: (0, gitinfo_1.parsePrs)(mine_1.text)[0], gh: list_1.ok }); })];
                case 9:
                    _d.sent();
                    return [3 /*break*/, 12];
                case 10:
                    _c = _d.sent();
                    return [3 /*break*/, 12];
                case 11:
                    detailBusy = false;
                    $.ui.invalidate('ui.render');
                    return [7 /*endfinally*/];
                case 12: return [2 /*return*/];
            }
        });
    });
}
