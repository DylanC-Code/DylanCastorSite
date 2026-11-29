import { round } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    dot,
    group,
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The sky over the street: small stars, some twinkling (4s), always the same
 * ones (a seeded draw), and a moon with its halo.
 */
interface Stars {
    readonly seed: number;
    readonly count: number;
    readonly x: readonly [number, number];
    readonly y: readonly [number, number];
    readonly sizes: readonly [number, number];
}

/** The same draw of numbers in [0, 1) every time, from its seed. */
function drawsFrom(seed: number): () => number {
    let state = seed;
    return function next(): number {
        state = (state * 16_807) % 2_147_483_647;
        return state / 2_147_483_647;
    };
}

export function stars({ seed, count, x, y, sizes }: Stars): readonly Shape[] {
    const draw = drawsFrom(seed);
    return Array.from({ length: count }, () => {
        const cx = round(x[0] + draw() * x[1]);
        const cy = round(y[0] + draw() * y[1]);
        const r = draw() > 0.8 ? sizes[0] : sizes[1];
        const cls = draw() > 0.55 ? "cu star" : "cu";
        const style = `opacity:.55;animation-delay:${-round(draw() * 4)}s`;
        return dot([cx, cy, r], cls, { style });
    });
}

export const moon: readonly Shape[] = [
    halo([862, 34, 40]),
    solid("M866 20a14.5 14.5 0 1 0 8 26a12 12 0 0 1 -8 -26z"),
];

/** The desktop sky, the moon at x 862, the faint roofs behind the street. */
export function desktopSky(street: number): readonly Shape[] {
    const roofs = Array.from({ length: 26 }, (_, q) => {
        const width = 16 + ((q * 7) % 5) * 5;
        const height = ((q * 5) % 4) * 7 - 10;
        return q % 3 === 1
            ? `v${-height - 14}h5v10l${width / 2} -9l${width / 2} 9v${height + 4}`
            : `v${height}h${width}v${-height}`;
    });
    return [
        ...stars({
            seed: 7,
            count: 46,
            x: [336, 734],
            y: [5, 56],
            sizes: [1.3, 0.8],
        }),
        ...moon,
        path(`M326 ${street - 46}${roofs.join("")}H1075`, "f", {
            opacity: 0.75,
        }),
    ];
}

/** The phone's sky: fewer stars, a small moon. */
export function phoneSky(): readonly Shape[] {
    return [
        ...stars({
            seed: 11,
            count: 20,
            x: [92, 260],
            y: [3, 16],
            sizes: [1.1, 0.7],
        }),
        group(
            { transform: "translate(290 11) scale(.5) translate(-866 -34)" },
            moon,
        ),
    ];
}
