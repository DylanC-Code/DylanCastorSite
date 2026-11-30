import {
    type CutGeometry,
    floorOf,
    layerCount,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    faint,
    group,
    path,
    type Shape,
    solid,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Recover: a well (a low wall, two posts, a plain pitched roof). Down the shaft
 * a ladder, and a bucket on its line: every 21s it goes down to the deepest
 * layer and comes back.
 */
export const wellHead: readonly Shape[] = [
    box([-28, -18, 56, 18]),
    path("M-31 -18h62"),
    path("M-24 -18V-64M24 -18V-64"),
    solid("M-34 -64L0 -88L34 -64z"),
    path("M-24 -50h48"),
    { tag: "circle", attrs: { cx: 0, cy: -50, r: 3.5, class: "s" } },
];

/** How far the bucket goes down: to just above the deepest floor. */
export function bucketTravel(cut: CutGeometry): number {
    return floorOf(cut, layerCount - 1) - cut.street - cut.crossing.well.above;
}

export function ladder(cut: CutGeometry, x: number): readonly Shape[] {
    const { street: st, bottom } = cut;
    const { ladderHalf: half, rungStep } = cut.crossing.well;
    const rungs = Math.floor((bottom - st - 10) / rungStep);
    return [
        faint(
            `M${x - half} ${st + 4}V${bottom}M${x + half} ${st + 4}V${bottom}`,
        ),
        faint(
            times(
                rungs,
                (q) => `M${x - half} ${st + 12 + q * rungStep}h${2 * half}`,
            ),
        ),
    ];
}

export function bucket(cut: CutGeometry, x: number, clip: string): Shape {
    const { street: st } = cut;
    const w = cut.crossing.well;
    const top = st + w.bailTop;
    return group({ "clip-path": `url(#${clip})` }, [
        group({ class: "bucket", style: `--d:${bucketTravel(cut)}px` }, [
            path(
                `M${x} ${st - w.ropeTop}V${st + w.hook}M${x - w.bailHalf} ${top}Q${x} ${st + w.bailPeak} ${x + w.bailHalf} ${top}`,
            ),
            solid(
                `M${x - w.half} ${top}h${2 * w.half}l${-w.taper} ${w.height}h${-(2 * w.half - 2 * w.taper)}z`,
            ),
        ]),
    ]);
}
