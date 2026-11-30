"use strict";
// Lógica pura das sessões em paralelo (v0.3), sem `$`, sem fs, sem relógio: `now` entra por parâmetro.
// Cada sessão grava um PeerFile em ~/.claude/skim-it/fleet/<sessionId>.json. Testada em scripts/check-fleet.mjs.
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.normPath = exports.OLD_MS = exports.plural = exports.STATUS_ORDER = exports.TODAY_MS = exports.RECENT_MS = exports.DEAD_MS = exports.SILENCE_MS = exports.HOUR = exports.MIN = void 0;
exports.parsePeer = parsePeer;
exports.sessionStatus = sessionStatus;
exports.groupByProject = groupByProject;
exports.family = family;
exports.waitingCounter = waitingCounter;
exports.demoPeers = demoPeers;
exports.waitingMine = waitingMine;
exports.isScratch = isScratch;
exports.sessionLabel = sessionLabel;
exports.ago = ago;
exports.backgroundText = backgroundText;
exports.waitingText = waitingText;
exports.statusWords = statusWords;
exports.statusWord = statusWord;
exports.nextCron = nextCron;
exports.backgroundOf = backgroundOf;
exports.deskActivity = deskActivity;
exports.archivable = archivable;
exports.toneIndex = toneIndex;
exports.inkOn = inkOn;
var i18n_1 = require("./i18n");
exports.MIN = 60000;
exports.HOUR = 60 * exports.MIN;
exports.SILENCE_MS = 10 * exports.MIN; // rodando sem evento há mais disso: sem sinal
exports.DEAD_MS = 3 * exports.MIN; // arquivo sem update há mais disso: sessão morta (as vivas batem a cada 30 s)
exports.RECENT_MS = 2 * exports.HOUR;
exports.TODAY_MS = 24 * exports.HOUR;
var KINDS = ['working', 'background', 'waiting', 'review', 'idle'];
var num = function (v) { return typeof v === 'number' && Number.isFinite(v); };
var str = function (v) { return typeof v === 'string'; };
// Valida o arquivo lido do disco; nunca lança, devolve null se for lixo.
function parsePeer(text) {
    var o;
    try {
        o = JSON.parse(text);
    }
    catch (_a) {
        return null;
    }
    if (!o || typeof o !== 'object' || Array.isArray(o))
        return null;
    if (!str(o.id) || !o.id || !str(o.host) || !str(o.root) || !str(o.cwd))
        return null;
    if (!KINDS.includes(o.kind))
        return null;
    if (!num(o.lastTurnAt) || !num(o.startedAt) || !num(o.updatedAt))
        return null;
    var peer = {
        id: o.id,
        host: o.host,
        root: o.root,
        cwd: o.cwd,
        label: str(o.label) ? o.label : '',
        topic: str(o.topic) ? o.topic : '',
        kind: o.kind,
        lastTurnAt: o.lastTurnAt,
        lastEventAt: num(o.lastEventAt) ? o.lastEventAt : o.updatedAt,
        startedAt: o.startedAt,
        updatedAt: o.updatedAt,
        editedFiles: num(o.editedFiles) ? Math.max(0, Math.floor(o.editedFiles)) : 0,
    };
    if (str(o.parentHost) && o.parentHost)
        peer.parentHost = o.parentHost;
    if (str(o.waitingWhat) && (o.waitingWhat === 'responder pergunta' || /^aprovar .+/.test(o.waitingWhat))) {
        peer.waitingWhat = o.waitingWhat;
    }
    var b = o.background;
    if (b && typeof b === 'object') {
        peer.background = { agents: num(b.agents) ? b.agents : 0, shells: num(b.shells) ? b.shells : 0 };
        if (num(b.wakeAt))
            peer.background.wakeAt = b.wakeAt;
    }
    return peer;
}
function hasBackground(p, now) {
    var b = p.background;
    return !!b && (b.agents > 0 || b.shells > 0 || (b.wakeAt !== undefined && b.wakeAt > now));
}
// Estado exibido: sem update há mais de 24 h é antiga; morta (sem update há mais de 3 min) nunca é
// precisa, rodando nem segundo plano e vale pelo último turno (pronta continua pronta); viva:
// esperando vence tudo, rodando (sem sinal se 10 min sem evento), segundo plano, pronta, senão o tempo parado.
function sessionStatus(p, now) {
    if (now - p.updatedAt > exports.TODAY_MS)
        return 'antiga';
    if (now - p.updatedAt <= exports.DEAD_MS) {
        if (p.kind === 'waiting')
            return 'precisa';
        if (p.kind === 'working') {
            if (now - p.lastEventAt <= exports.SILENCE_MS)
                return 'rodando';
            return hasBackground(p, now) ? 'segundo-plano' : 'sem-sinal';
        }
        if (p.kind === 'background' && hasBackground(p, now))
            return 'segundo-plano';
    }
    var since = now - p.lastTurnAt;
    if (p.kind === 'review' && since <= exports.TODAY_MS)
        return 'pronta';
    if (since < exports.RECENT_MS)
        return 'recente';
    if (since < exports.TODAY_MS)
        return 'hoje';
    return 'antiga';
}
// Prioridade no painel; antiga não aparece, só conta.
exports.STATUS_ORDER = ['precisa', 'rodando', 'segundo-plano', 'pronta', 'sem-sinal', 'recente', 'hoje'];
// Separa as do meu projeto das demais; dentro de cada grupo ordena por estado e, no empate, pela mais recente.
function groupByProject(peers, myRoot, now) {
    var out = { mine: [], others: [], antigas: 0 };
    for (var _i = 0, peers_1 = peers; _i < peers_1.length; _i++) {
        var peer = peers_1[_i];
        var status_1 = sessionStatus(peer, now);
        if (status_1 === 'antiga') {
            out.antigas++;
            continue;
        }
        ;
        (peer.root === myRoot ? out.mine : out.others).push({ peer: peer, status: status_1 });
    }
    var rank = function (r) { return exports.STATUS_ORDER.indexOf(r.status); };
    var cmp = function (a, b) { return rank(a) - rank(b) || b.peer.lastTurnAt - a.peer.lastTurnAt || a.peer.id.localeCompare(b.peer.id); };
    out.mine.sort(cmp);
    out.others.sort(cmp);
    return out;
}
// Mãe (pelo parentHost de quem sou) e filhas (quem tem a mim como pai), com estado.
function family(peers, me, now) {
    var row = function (peer) { return ({ peer: peer, status: sessionStatus(peer, now) }); };
    var mom = me.parentHost ? peers.find(function (p) { return p.host === me.parentHost && p.id !== me.id; }) : undefined;
    return {
        mother: mom ? row(mom) : null,
        children: peers.filter(function (p) { return p.parentHost === me.host && p.id !== me.id; }).map(row),
    };
}
// Quantas sessões esperam por você (menos esta). A linha âmbar completa só vale para filha esperando.
function waitingCounter(peers, me, now) {
    var waiting = peers.filter(function (p) { return p.id !== me.id && sessionStatus(p, now) === 'precisa'; });
    var child = waiting.find(function (p) { return p.parentHost === me.host; });
    return { count: waiting.length, childWaiting: !!child, child: child };
}
// Frota de demonstração (/skim-it demo): seis sessões de exemplo no projeto desta, para ver e gravar a band
// completa sem abrir dez janelas. Esta sessão vira a terceira, rodando.
function demoPeers(me, now) {
    var M = 60000;
    var mk = function (n, topic, kind, extra) {
        if (extra === void 0) { extra = {}; }
        return (__assign({ id: 'demo-' + n, host: 'demo-' + n, root: me.root, cwd: me.cwd, label: me.label, topic: topic, kind: kind, lastTurnAt: now - 2 * M, lastEventAt: now - 30000, startedAt: now - (70 - n * 8) * M, updatedAt: now, editedFiles: 0 }, extra));
    };
    return [
        mk(1, 'Revisão do coletor', 'working'),
        mk(2, 'Triagem das fotos', 'waiting', { waitingWhat: 'aprovar Bash' }),
        __assign(__assign({}, me), { kind: 'working', startedAt: now - (70 - 3 * 8) * M, lastEventAt: now, updatedAt: now }),
        mk(4, 'Board de aprovação', 'review', { editedFiles: 3, lastTurnAt: now - 8 * M }),
        mk(5, 'Busca no Google Imagens', 'background', { background: { agents: 1, shells: 0 } }),
        mk(6, 'Testes do gate SVG', 'working'),
        mk(7, 'Docs do desenho', 'idle', { lastTurnAt: now - 40 * M, lastEventAt: now - 40 * M }),
    ];
}
// Sessões deste projeto (menos esta) que esperam por você, na ordem do painel: a primeira é a do aviso.
function waitingMine(peers, me, now) {
    return groupByProject(peers, me.root, now).mine.filter(function (r) { return r.status === 'precisa' && r.peer.id !== me.id; });
}
// Pasta de rascunho do app: chat sem projeto.
function isScratch(cwd) {
    return /scratch-workspaces|\/scratch-\d{4}-\d{2}-\d{2}-/i.test(cwd.replace(/\\/g, '/'));
}
// Rótulo curto: "chat" para rascunho; nome do repo se houver; senão a última pasta; worktree do Treehouse vira "repo#2".
function sessionLabel(cwd, repoName, lang) {
    var _a;
    if (lang === void 0) { lang = 'pt'; }
    var path = cwd.replace(/\\/g, '/').replace(/\/+$/, '');
    if (!repoName && isScratch(path))
        return 'chat';
    var slot = (_a = path.match(/\/\.treehouse\/[^/]+\/(\d+)\/[^/]+/)) === null || _a === void 0 ? void 0 : _a[1];
    var base = (repoName || path.split('/').filter(Boolean).pop() || (0, i18n_1.tr)(lang, 'label.session')).toLowerCase();
    return slot ? base + '#' + slot : base;
}
function ago(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    return s < 60 ? s + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : s < 86400 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + ' d';
}
var plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
exports.plural = plural;
// "2 agentes, 1 comando"
function backgroundText(b, lang) {
    if (lang === void 0) { lang = 'pt'; }
    return [b.agents ? (0, i18n_1.cnt)(lang, b.agents, 'agent') : '', b.shells ? (0, i18n_1.cnt)(lang, b.shells, 'shell') : ''].filter(Boolean).join(', ');
}
// O que a sessão espera, como o arquivo guarda (em português, valor de dados), dito no idioma de quem lê.
function waitingText(w, lang) {
    if (lang === void 0) { lang = 'pt'; }
    return w === 'responder pergunta' ? (0, i18n_1.tr)(lang, 'wait.question') : (0, i18n_1.tr)(lang, 'wait.approve', { tool: w.slice('aprovar '.length) });
}
// O que a linha do painel diz do estado (esperando, o quê).
function statusWords(r, now, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var p = r.peer;
    switch (r.status) {
        case 'precisa': return p.waitingWhat ? waitingText(p.waitingWhat, lang) : (0, i18n_1.tr)(lang, 'st.waits');
        case 'rodando': return (0, i18n_1.tr)(lang, 'st.running');
        case 'segundo-plano': return (0, i18n_1.tr)(lang, 'st.bg') + (p.background && backgroundText(p.background, lang) ? ' · ' + backgroundText(p.background, lang) : '');
        case 'pronta': return (0, i18n_1.tr)(lang, 'st.ready');
        case 'sem-sinal': return (0, i18n_1.tr)(lang, 'st.nosignal', { t: ago(now - p.lastEventAt) });
        default: return (0, i18n_1.tr)(lang, 'st.idle', { t: ago(now - p.lastTurnAt) });
    }
}
// Palavra curta: band no celular e chips das filhas.
function statusWord(s, lang) {
    if (lang === void 0) { lang = 'pt'; }
    var key = s === 'recente' || s === 'hoje' || s === 'antiga' ? 'parada' : s;
    return (0, i18n_1.tr)(lang, ('sw.' + key));
}
// Campo de cron (*, número, faixa, lista, passo) como conjunto de valores; null se não entendo.
function cronSet(part, lo, hi) {
    var ok = new Set();
    for (var _i = 0, _a = part.split(','); _i < _a.length; _i++) {
        var piece = _a[_i];
        var m = piece.match(/^(?:(\*)|(\d+)(?:-(\d+))?)(?:\/(\d+))?$/);
        if (!m)
            return null;
        var step = m[4] ? Number(m[4]) : 1;
        if (step < 1)
            return null;
        var a = m[1] ? lo : Number(m[2]);
        var b = m[1] ? hi : m[3] ? Number(m[3]) : m[4] ? hi : a;
        for (var v = a; v <= b; v += step)
            ok.add(v);
    }
    return ok;
}
// Próxima vez (hora local) em que um cron de 5 campos dispara depois de `now`, em até 48 h.
function nextCron(schedule, now) {
    var f = schedule.trim().split(/\s+/);
    if (f.length !== 5)
        return undefined;
    var lim = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 6]];
    var sets = f.map(function (part, i) { return cronSet(part, lim[i][0], lim[i][1]); });
    if (sets.some(function (s) { return !s; }))
        return undefined;
    var _a = sets, mi = _a[0], ho = _a[1], dm = _a[2], mo = _a[3], dw = _a[4];
    var start = new Date(now);
    start.setSeconds(0, 0);
    for (var i = 1; i <= 2880; i++) {
        var d = new Date(start.getTime() + i * exports.MIN);
        // Dia do mês e dia da semana: se os dois são restritos, vale um OU o outro (regra do cron).
        var day = f[2] !== '*' && f[4] !== '*' ? dm.has(d.getDate()) || dw.has(d.getDay()) : dm.has(d.getDate()) && dw.has(d.getDay());
        if (mi.has(d.getMinutes()) && ho.has(d.getHours()) && mo.has(d.getMonth() + 1) && day)
            return d.getTime();
    }
    return undefined;
}
// Fim de turno (classic.Stop): trabalho em segundo plano a partir de background_tasks e session_crons.
function backgroundOf(tasks, crons, now) {
    var t = tasks !== null && tasks !== void 0 ? tasks : [];
    var agents = t.filter(function (x) { return x.type === 'subagent'; }).length;
    var shells = t.length - agents;
    var wakeAt;
    for (var _i = 0, _a = crons !== null && crons !== void 0 ? crons : []; _i < _a.length; _i++) {
        var c = _a[_i];
        var at = c.schedule ? nextCron(c.schedule, now) : undefined;
        if (at !== undefined && (wakeAt === undefined || at < wakeAt))
            wakeAt = at;
    }
    if (!agents && !shells && wakeAt === undefined)
        return undefined;
    return wakeAt === undefined ? { agents: agents, shells: shells } : { agents: agents, shells: shells, wakeAt: wakeAt };
}
exports.OLD_MS = 30 * 24 * exports.HOUR;
// Instante da última atividade que o Desktop informa; sem campo conhecido, undefined (e nunca se arquiva às cegas).
function deskActivity(r) {
    for (var _i = 0, _a = ['lastActivityAt', 'lastActiveAt', 'updatedAt', 'lastMessageAt', 'modifiedAt']; _i < _a.length; _i++) {
        var k = _a[_i];
        var v = r[k];
        var n = typeof v === 'number' ? v : typeof v === 'string' ? Date.parse(v) : NaN;
        if (Number.isFinite(n))
            return n < 1e12 ? n * 1000 : n;
    }
    return undefined;
}
var running = function (r) { return r.isRunning === true || r.running === true || r.status === 'running'; };
// Caminho como chave de projeto: barras normais, sem barra final, minúsculo em unidade do Windows.
var normPath = function (p) {
    var s = p.replace(/\\/g, '/').replace(/\/+$/, '');
    return /^[a-z]:/i.test(s) ? s.toLowerCase() : s;
};
exports.normPath = normPath;
// Candidatas ao arquivamento em lote: paradas há mais de 30 dias. Nunca entram: esta sessão (selfHost),
// linha sem sessionId texto, pinada, rodando e filha de sessão rodando. Sem selfHost não se arquiva nada.
function archivable(rows, now, selfHost) {
    if (!selfHost)
        return [];
    var live = new Set(rows.filter(function (r) { return typeof r.sessionId === 'string' && running(r); }).map(function (r) { return r.sessionId; }));
    return rows.filter(function (r) {
        var _a, _b;
        if (typeof r.sessionId !== 'string' || !r.sessionId || r.sessionId === selfHost)
            return false;
        var at = deskActivity(r);
        if (at === undefined || now - at <= exports.OLD_MS)
            return false;
        if (r.pinned === true || r.isPinned === true || running(r))
            return false;
        var parent = String((_b = (_a = r.parentSessionId) !== null && _a !== void 0 ? _a : r.startedBy) !== null && _b !== void 0 ? _b : '');
        return !(parent && live.has(parent));
    });
}
// Índice estável da sessão entre as do mesmo projeto (início e id), para o tom ser sempre o mesmo.
function toneIndex(peers, myRoot, id) {
    var mates = peers.filter(function (p) { return p.root === myRoot; }).sort(function (a, b) { return a.startedAt - b.startedAt || a.id.localeCompare(b.id); });
    return { index: Math.max(0, mates.findIndex(function (p) { return p.id === id; })), total: Math.max(1, mates.length) };
}
// Texto escuro ou claro, o de maior contraste (WCAG) sobre o fundo #rrggbb; para o chip do projeto.
function inkOn(hex) {
    var lin = function (i) {
        var x = parseInt(hex.slice(i, i + 2), 16) / 255;
        return x <= 0.03928 ? x / 12.92 : Math.pow(((x + 0.055) / 1.055), 2.4);
    };
    var lum = 0.2126 * lin(1) + 0.7152 * lin(3) + 0.0722 * lin(5);
    // contraste com branco (1.05 / (lum + 0.05)) contra o com #111111 (lum 0.0056)
    return 1.05 / (lum + 0.05) >= (lum + 0.05) / 0.0556 ? '#ffffff' : '#111111';
}
