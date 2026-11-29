import {
    type CutGeometry,
    floorOf,
    layerCount,
    layerTop,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    dot,
    path,
    type Shape,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Secure: a lean gate (two posts with a small ball, one arch, three bars, one
 * rail, one padlock). Down the shaft a grille across it at every layer. Nothing
 * moves: it is the one shaft that stays still.
 */
const bars = [-12, 0, 12]
    .map((d) => `M${d} 0V${round(-60 - 26 * Math.sqrt(1 - (d / 24) ** 2))}`)
    .join("");

export const gateHead: readonly Shape[] = [
    path("M-24 0V-74M24 0V-74"),
    dot([-24, -77.5, 3.2]),
    dot([24, -77.5, 3.2]),
    path("M-24 -60a24 26 0 0 1 48 0"),
    path(bars),
    path("M-24 -34h48"),
    path("M-3.5 -39v-4a3.5 3.5 0 0 1 7 0v4"),
    box([-6.5, -39, 13, 10.5]),
    dot([0, -35, 1.6], "cu"),
    path("M0 -34v3"),
];

export function grilles(cut: CutGeometry, x: number): readonly Shape[] {
    const half = cut.shaftHalf;
    const { bars: across, knob } = cut.crossing.grille;
    return Array.from({ length: layerCount }, (_, index) => {
        const top = layerTop(cut, index) + 14;
        const under = floorOf(cut, index);
        const rails = `M${x - half} ${top}h${2 * half}M${x - half} ${under - 6}h${2 * half}`;
        const uprights = across
            .map((dx) => `M${x + dx} ${top}V${under}`)
            .join("");
        return [path(rails + uprights), dot([x, (top + under) / 2, knob])];
    }).flat();
}
