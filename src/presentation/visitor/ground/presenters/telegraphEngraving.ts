import {
    at,
    box,
    faint,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The ask's engraving, 300 × 130 (handoff, "The ask"): a telegraph pole on the
 * ground, two wires leaving to the right, a bright point travelling on the
 * upper one. The gentleman stands by the pole (TelegraphEngraving.astro).
 */
const insulators: readonly (readonly [number, number])[] = [
    [-18, -86],
    [18, -86],
    [-12, -72],
    [12, -72],
];

const upper = "M78 27q110 26 222 6";

export const telegraph: readonly Shape[] = [
    path("M0 118H300"),
    at(96, 118, [
        box([-1.8, -92, 3.6, 92]),
        path("M-10 0h20"),
        box([-22, -86, 44, 3]),
        box([-15, -72, 30, 3]),
        faint("M0 -66l-12 -14M0 -66l12 -14"),
        ...insulators.map(([dx, y]) => solid(`M${dx - 2.5} ${y}h5l-1 -5h-3z`)),
    ]),
    path(`${upper}M84 41q108 24 216 6`),
    path(upper, "pulse"),
];
