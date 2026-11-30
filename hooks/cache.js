"use strict";
// Caches e conjuntos com teto: sem isso os de módulo crescem a sessão inteira. Puro.
Object.defineProperty(exports, "__esModule", { value: true });
exports.memo = memo;
exports.addBounded = addBounded;
/** Valor guardado em `map` sob `key`; calcula com `make` se faltar e descarta o mais antigo acima de `max`. */
function memo(map, key, make, max) {
    if (max === void 0) { max = 200; }
    if (map.has(key))
        return map.get(key);
    var value = make();
    map.set(key, value);
    if (map.size > max)
        map.delete(map.keys().next().value);
    return value;
}
/** Põe `value` no conjunto e descarta os mais antigos acima de `max`. */
function addBounded(set, value, max) {
    if (max === void 0) { max = 200; }
    set.delete(value);
    set.add(value);
    while (set.size > max)
        set.delete(set.values().next().value);
}
