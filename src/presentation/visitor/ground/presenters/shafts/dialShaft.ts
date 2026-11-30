import {
    type CutGeometry,
    layerCount,
    layerTop,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    dot,
    faint,
    glow,
    group,
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Watch: a large dial on a plain post, a small bell on top. The needle never
 * rests (7s); the bell rings every 5s. Down the shaft a small round light at
 * the middle of each layer; they brighten one after the other, 1s apart.
 */
function bell(y: number, k: number): Shape {
    return group({ class: "ring", style: "transform-origin:50% 0" }, [
        path(`M0 ${y}v${round(3 * k)}`),
        solid(
            `M${round(-6 * k)} ${round(y + 13 * k)}q${round(k)} ${round(-10 * k)} ${round(6 * k)} ${round(-10 * k)}q${round(5 * k)} 0 ${round(6 * k)} ${round(10 * k)}z`,
        ),
        dot([0, round(y + 14.5 * k), round(1.5 * k)], "cu"),
    ]);
}

function dial(y: number, r: number): readonly Shape[] {
    const ticks = `1 ${round(((r - 5.5) * Math.PI) / 8 - 1)}`;
    return [
        halo([0, y, r * 2.6], "wl", -4.2),
        dot([0, y, r]),
        dot([0, y, r - 2.6], "l"),
        dot([0, y, r - 5.5], "f", { "stroke-dasharray": ticks }),
        group({ class: "ndl fb" }, [
            path(`M0 ${y + 3}V${round(y - r + 5)}`),
            dot([0, y, r - 3], "none"),
        ]),
        dot([0, y, 2], "cu"),
    ];
}

export const dialHead: readonly Shape[] = [
    box([-2.2, -56, 4.4, 56]),
    path("M-10 0h20M-7 -5h14M-5 -52h10"),
    path("M0 -94V-100M-6 -100q6 -7 12 0"),
    bell(-103, 0.8),
    ...dial(-74, 18),
];

export function dialLights(cut: CutGeometry, x: number): readonly Shape[] {
    const { r, glow: light, stalk } = cut.crossing.light;
    return Array.from({ length: layerCount }, (_, index) => {
        const y = layerTop(cut, index) + (cut.layerHeight - 14) / 2 + 4;
        return [
            group({ class: "wl", style: `animation-delay:${index - 5}s` }, [
                glow([x, y, light]),
                dot([x, y, r], "cu"),
            ]),
            dot([x, y, r], "l"),
            faint(`M${x} ${y - r}v${-stalk}`),
        ];
    }).flat();
}
