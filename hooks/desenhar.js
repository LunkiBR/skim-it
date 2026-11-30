"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.draw = draw;
function draw(el, p, alt, interactive) {
    if (interactive === void 0) { interactive = false; }
    var Svg = el.Svg, Text = el.Text;
    if (!Svg)
        return <Text dimColor>{alt}</Text>;
    return <Svg source={p.source} alt={alt} width={p.width} height={p.height} isInteractive={interactive ? true : undefined}/>;
}
