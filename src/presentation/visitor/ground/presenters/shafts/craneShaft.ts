import {
    type CutGeometry,
    floorOf,
    layerCount,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    dot,
    faint,
    glow,
    group,
    path,
    type Shape,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Deliver: an iron crane on the street (a tall post, a curved brace, a scroll,
 * its arm over the shaft, a pulley), drawn around its foot at (0, 0). Down the
 * shaft, a crate with a lit seal on its hook: every 15s it goes down through
 * the five layers, and the hook comes back up empty.
 */
export const craneHead: readonly Shape[] = [
    path("M-30 0V-96"),
    faint("M-26 0V-96"),
    dot([-28, -100, 3.5]),
    path("M-38 0h20M-36 -5h16"),
    path("M-30 -86H10M-30 -82H8"),
    path("M-30 -44Q-4 -50 4 -82"),
    faint("M-30 -60q14 -1 13 -12q-1 -7 -7 -6q-5 1 -3 6"),
    dot([0, -78, 6]),
    dot([0, -78, 1.8], "l"),
    path("M10 -86q5 2 2 6"),
];

/** How far the crate goes down: to just above the deepest floor. */
export function crateTravel(cut: CutGeometry): number {
    return floorOf(cut, layerCount - 1) - cut.street - cut.crossing.crate.above;
}

export function craneLoad(cut: CutGeometry, x: number, clip: string): Shape {
    const { street: st } = cut;
    const c = cut.crossing.crate;
    const seal = st + c.boxTop + c.height / 2;
    return group({ "clip-path": `url(#${clip})` }, [
        group({ class: "dcr", style: `--d:${crateTravel(cut)}px` }, [
            path(
                `M${x} ${st - c.ropeTop}V${st + c.hook}M${x - c.hookHalf} ${st + c.hook}q${c.hookHalf} ${2 * c.hookHalf} ${2 * c.hookHalf} 0`,
            ),
            group({ class: "dbox" }, [
                path(
                    `M${x - c.slingHalf} ${st + c.boxTop}L${x} ${st + c.slingTop}L${x + c.slingHalf} ${st + c.boxTop}`,
                ),
                box([x - c.half, st + c.boxTop, 2 * c.half, c.height]),
                glow([x, seal, c.glow]),
                dot([x, seal, c.seal], "cu"),
                ...(c.ring > 0 ? [dot([x, seal, c.ring], "f")] : []),
            ]),
        ]),
    ]);
}
