import { cutGeometry } from "#/presentation/visitor/ground/presenters/cutGeometry.ts";
import {
    floorOf,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import type { Spot } from "#/presentation/visitor/ground/state/visitorTrip.ts";

/**
 * Where the visitor goes on the desktop picture, as offsets from where he
 * stands at the lift door (feet at the street, x 69, at 0.56 of his size): down
 * the lift to a layer's floor; along the street until his left edge is 81 left
 * of a shaft's centre (x 339, 515, 691, 867).
 */
export const visitorStand = { x: 69, scale: 0.56 } as const;

/** His left edge: the hem of his coat, 18 into his 60-wide drawing. */
const leftEdge = visitorStand.x + 18 * visitorStand.scale;

export function layerStop(index: number): Spot {
    return { x: 0, y: floorOf(cutGeometry, index) - cutGeometry.street };
}

export function shaftStop(index: number): Spot {
    const x = cutGeometry.shafts[index] ?? 0;
    return { x: round(x - 81 - leftEdge), y: 0 };
}
