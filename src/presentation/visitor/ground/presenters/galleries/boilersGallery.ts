import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    at,
    box,
    dot,
    faint,
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Layer 1, Machines: three round boiler fronts with their fire and maker's
 * plate (round, round, diamond); one pipe runs behind them at mid height. A
 * bright point travels along the pipe (1.8s); the fires flicker.
 */
function fire(x: number, y: number, r: number): readonly Shape[] {
    return [
        halo([x, y, r * 3.2], "flick"),
        dot([x, y, r]),
        path(
            `M${x - r * 0.5} ${y + r * 0.35}q${r * 0.5} ${-r * 1.2} ${r * 0.5} ${-r * 0.3}q${r * 0.4} ${-r * 0.4} ${r * 0.5} ${r * 0.3}`,
        ),
    ];
}

function plate(y: number, diamond: boolean): readonly Shape[] {
    return diamond
        ? [
              solid(`M0 ${y - 5.5}l5.5 5.5l-5.5 5.5l-5.5 -5.5z`),
              faint(`M0 ${y - 2.5}l2.5 2.5l-2.5 2.5l-2.5 -2.5z`),
          ]
        : [dot([0, y, 5]), dot([0, y, 2.6], "f")];
}

export function boiler(r: number, diamond: boolean): readonly Shape[] {
    const cy = -(r + 4);
    return [
        box([-r - 6, -4, 2 * r + 12, 4]),
        dot([0, cy, r]),
        dot([0, cy, r - 3.5], "l"),
        dot([0, cy, r - 7], "f", { "stroke-dasharray": "1 4.5" }),
        ...fire(0, cy + 9, 6),
        ...plate(cy - 9.5, diamond),
    ];
}

/** The pipe's two lines, 2 either side of its middle, and its bright point. */
function pipe(cut: CutGeometry): readonly Shape[] {
    const [[from, y] = [0, 0], [to] = [0, 0], rise] = cut.gallery.pipe;
    if (rise === undefined) {
        return [
            path(`M${from} ${y - 2}H${to}M${from} ${y + 2}H${to}`),
            path(`M${from} ${y}H${to}`, "pulse", {
                style: "animation-duration:1.8s",
            }),
        ];
    }
    const top = rise[1];
    return [
        path(
            `M${from} ${y - 2}H${to - 2}V${top}M${from} ${y + 2}H${to + 2}V${top}`,
        ),
        path(`M${from} ${y}H${to}V${top}`, "pulse", {
            style: "animation-duration:1.8s",
        }),
    ];
}

export function boilersGallery(cut: CutGeometry): readonly Shape[] {
    const { centres, boiler: r } = cut.gallery;
    return [
        ...pipe(cut),
        ...centres.map((x, index) => at(x, 0, boiler(r, index === 2))),
    ];
}
