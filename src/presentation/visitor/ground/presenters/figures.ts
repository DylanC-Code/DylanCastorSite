import { round } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    dot,
    faint,
    group,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The people of the cut, drawn as floor I's gentleman is (60 × 112, feet at y
 * 108): the gentleman in his bowler with his cane, a passer-by or a customer in
 * a beanie, a worker in a cap. Their arms and legs swing when their group is
 * walking (class `wk`).
 */
type Hat = "bowler" | "beanie" | "cap";

const hats: Record<Hat, readonly Shape[]> = {
    bowler: [solid("M22.5 15c1-9 16-10 18-3l7 2v2.5H22.5z")],
    beanie: [
        solid("M23 17c-1.5-13 17.5-13 16 0z"),
        solid("M22 14h18v4.5H22z"),
        dot([31, 5.5, 3], "cu"),
    ],
    cap: [solid("M23 15.5c0-8 15-9 16-1l7 2.5v2H23z")],
};

const arm = {
    origin: "30px 36px",
    swing: "14deg",
    d: "M27 34h6l1 29a3 3 0 0 1-6 0z",
};
const leg = {
    origin: "29px 66px",
    swing: "20deg",
    d: "M25 62h8l-1 38 7 5v3H25z",
};

/** An arm (swings 14deg from the shoulder) or a leg (20deg from the hip). */
function limb(cls: string, kind: "arm" | "leg"): Shape {
    const { origin, swing, d } = kind === "arm" ? arm : leg;
    const style = `transform-origin:${origin};--a:${swing}`;
    return group({ class: cls, style }, [solid(d)]);
}

export function figure(hat: Hat, cane = false): readonly Shape[] {
    const front = limb("af", "arm");
    const frontArm = cane
        ? group(front.attrs, [
              ...(front.children ?? []),
              path("M31 63L42 108M29 61c-3-3 1-7 4-4"),
          ])
        : front;
    return [
        limb("ab", "arm"),
        limb("lb", "leg"),
        limb("lf", "leg"),
        solid("M22 34c0-7 16-8 17 0l4 47H18z"),
        faint("M24 44l10 10M23 54l13 13M22 65l14 14M30 40l8 8"),
        dot([31, 19, 7.5]),
        ...hats[hat],
        frontArm,
    ];
}

/** Where someone stands: feet at (x, y), at k of the size, maybe turned. */
export interface Stance {
    readonly x: number;
    readonly y: number;
    readonly k: number;
    readonly turned: boolean;
}

/** A worker in a cap at 0.4 of the size, as the galleries draw them. */
export function worker(x: number, turned = false): Shape {
    return standing({ x, y: 0, k: 0.4, turned }, "cap");
}

export function standing({ x, y, k, turned }: Stance, hat: Hat): Shape {
    const left = round(x + (turned ? 31 : -31) * k);
    const scale = turned ? `${-k} ${k}` : `${k}`;
    return group(
        {
            transform: `translate(${left} ${round(y - 108 * k)}) scale(${scale})`,
        },
        figure(hat),
    );
}
