import { walk } from "#/presentation/visitor/floor/state/visitorWalk.ts";

/**
 * The visitor's trip on floor IV's desktop picture (handoff, "The visitor"):
 * the lift takes him down to a layer; he walks along the street to a shaft.
 * Down a layer and a crossing picked, he rides up first, then walks; on the
 * street away from the lift and a layer picked, he walks back first, then rides
 * down. On the street he walks as on floor I (Dylan, 30 Nov). Spots are offsets
 * from where he stands at the lift door, in the picture's units. Pure:
 * behaviour/groundVisitor.ts plays it.
 */
export interface Spot {
    readonly x: number;
    readonly y: number;
}

export const atTheLift: Spot = { x: 0, y: 0 };

export interface Leg {
    readonly to: Spot;
    readonly ms: number;
    /** On the street: he walks, in whole strides of floor I's. */
    readonly strides: number;
    readonly facingLeft: boolean;
}

const liftPerSecond = 300;
const shortestMs = 350;

/** Along the street: floor I's walk, 300 a second in whole strides. */
function walkTo(from: Spot, to: Spot): Leg {
    const { strides, duration, facingLeft } = walk(from.x, to.x);
    return { to, ms: duration, strides, facingLeft };
}

/** Up or down the lift shaft, never under 0.35s. */
function rideTo(from: Spot, to: Spot): Leg {
    const seconds = Math.abs(to.y - from.y) / liftPerSecond;
    const ms = Math.max(shortestMs, Math.round(seconds * 1000));
    return { to, ms, strides: 0, facingLeft: false };
}

function legTo(from: Spot, to: Spot): Leg {
    return to.x === from.x ? rideTo(from, to) : walkTo(from, to);
}

function same(a: Spot, b: Spot): boolean {
    return a.x === b.x && a.y === b.y;
}

/** Down a layer, and the way on is not straight down: he rides up first. */
function ridesUpFirst(from: Spot, to: Spot): boolean {
    return from.y !== 0 && (to.x !== 0 || to.y === 0);
}

/** Along the street, and a layer or the lift is picked: he walks back. */
function walksBackFirst(from: Spot, to: Spot): boolean {
    return from.x !== 0 && to.x === 0;
}

function fromTheLift(to: Spot): readonly Leg[] {
    return same(to, atTheLift) ? [] : [legTo(atTheLift, to)];
}

/** The legs from `from` to `to`, in order; none when he is there. */
export function tripLegs(from: Spot, to: Spot): readonly Leg[] {
    if (same(from, to)) {
        return [];
    }
    const back = ridesUpFirst(from, to) || walksBackFirst(from, to);
    return back
        ? [legTo(from, atTheLift), ...fromTheLift(to)]
        : [legTo(from, to)];
}

/** The needle over the lift door: -62deg at the street, then by layer. */
export function needleFor(layer: number | null): number {
    return layer === null ? -62 : -38 + layer * 25;
}
