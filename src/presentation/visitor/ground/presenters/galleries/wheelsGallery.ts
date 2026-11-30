import {
    type Point,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    at,
    box,
    dot,
    group,
    path,
    type Shape,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Layer 3, Cluster: three great wheels on one belt; the bright studs on a rim
 * are the apps it carries. Every 12s the middle wheel slows and stops, its two
 * studs go out and one more lights on each neighbour; then it starts again and
 * takes them back. The belt's upper run goes right, its lower run back.
 */
type Stud = readonly [number, string?];

const carried: readonly (readonly Stud[])[] = [
    [[70], [250], [160, "come"]],
    [
        [110, "gone"],
        [290, "gone"],
    ],
    [[40], [220], [310, "come"]],
];
const turns = ["spin", "halt", "spin"] as const;

/** A point at `angle` degrees, `distance` from the wheel's hub at (0, cy). */
function onRim(angle: number, distance: number, cy: number): Point {
    const a = (angle * Math.PI) / 180;
    return [round(Math.cos(a) * distance), round(cy + Math.sin(a) * distance)];
}

/** A wheel: its radius, its loop, the studs it carries, its speed if not 7s. */
export interface Wheel {
    readonly r: number;
    readonly turn: string;
    readonly on: readonly Stud[];
    readonly seconds?: number;
}

/** A wheel of radius r on its stand, floor at 0. */
export function wheel({ r, turn, on, seconds }: Wheel): readonly Shape[] {
    const cy = -(r + 3);
    const spokes = times(8, (spoke) => {
        const [x1, y1] = onRim(spoke * 45, 4.5, cy);
        const [x2, y2] = onRim(spoke * 45, r - 2.8, cy);
        return `M${x1} ${y1}L${x2} ${y2}`;
    });
    const studs = on.map(([angle, cls = ""]) => {
        const [x, y] = onRim(angle, r - 1.4, cy);
        return dot([x, y, 2.4], `cu ${cls}`.trim());
    });
    const timing =
        seconds === undefined
            ? {}
            : { style: `animation-duration:${seconds}s` };
    return [
        path(`M${round(-r * 0.5)} 0L0 ${cy}L${round(r * 0.5)} 0`),
        box([round(-r * 0.62), -2.5, round(r * 1.24), 2.5]),
        dot([0, cy, r]),
        dot([0, cy, r - 2.8], "l"),
        dot([0, cy, round(r - 5.5)], "f"),
        group({ class: `${turn} fb`, ...timing }, [
            dot([0, cy, r + 2], "none"),
            path(spokes),
            ...studs,
        ]),
        dot([0, cy, 4.5]),
        dot([0, cy, 1.5], "cu"),
    ];
}

/** The small wheel where the belt turns, and the oiler's drive wheel. */
export const smallWheel: Wheel = { r: 12, turn: "spin", on: [], seconds: 3.36 };

function run(points: readonly Point[]): string {
    return points
        .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`)
        .join("");
}

export function wheelsGallery(cut: CutGeometry): readonly Shape[] {
    const { centres, wheel: r, beltUpper, beltLower } = cut.gallery;
    return [
        path(run(beltUpper), "l belt"),
        path(run(beltLower), "l belt"),
        ...centres.map((x, index) =>
            at(
                x,
                0,
                wheel({
                    r,
                    turn: turns[index] ?? "spin",
                    on: carried[index] ?? [],
                }),
            ),
        ),
    ];
}
