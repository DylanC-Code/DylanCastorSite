import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";

/**
 * The phone's picture, 358 × 654 (PHONE.md): the same cut redrawn tall, in the
 * pixels of a 390px phone. Five layers 96 high from y 140, the shafts 16 wide,
 * no end vault: the ground runs on from x 334.
 */
const centres = [146, 218, 290] as const;
const from = 118;
const to = 318;
const wheel = 23;

export const tallGeometry: CutGeometry = {
    frame: {
        waves: {
            step: 12,
            count: 31,
            amplitude: [2.4, 1.4],
            frequency: [0.7, 1.7],
        },
        rock: { count: 12, step: 26, spread: 9, jag: 5, depth: 20 },
        joints: [0, 0],
        flushFirst: false,
        floorTo: 334,
        ticks: false,
        wash: [2, 336],
        hit: [0, 358],
        lamp: {
            stem: 6,
            half: 3,
            depth: 6.5,
            haloDrop: 13,
            halo: 34,
            firstHalo: 42,
            firstX: null,
            vaults: 4,
        },
    },
    crossing: {
        headScale: 0.7,
        nameAbove: 80,
        stateAbove: 70,
        hitHead: [34, 100],
        hitShaft: 11,
        crate: {
            ropeTop: 700,
            clipAbove: 46,
            hook: 12,
            hookHalf: 3,
            slingTop: 16,
            slingHalf: 5,
            boxTop: 20,
            half: 6,
            height: 10,
            glow: 9,
            seal: 2.4,
            ring: 0,
            above: 36,
        },
        light: { r: 3, glow: 24, stalk: 7 },
        grille: { bars: [-3, 3], knob: 2.6 },
        well: {
            ladderHalf: 5,
            rungStep: 10,
            ropeTop: 700,
            clipAbove: 30,
            hook: 14,
            bailHalf: 5,
            bailTop: 20,
            bailPeak: 10,
            half: 5.5,
            height: 11,
            taper: 1.5,
            above: 34,
        },
    },
    width: 358,
    height: 654,
    street: 114,
    streetFrom: 0,
    streetTo: 358,
    cobbles: 13,
    layerTop: 140,
    layerHeight: 96,
    floor: 82,
    spring: 24,
    rise: 16,
    outer: 4,
    bays: [
        [6, 102],
        [118, 174],
        [190, 246],
        [262, 318],
    ],
    shafts: [110, 182, 254, 326],
    shaftHalf: 8,
    bottom: 620,
    gallery: {
        centres,
        from,
        to,
        hatch: 22,
        counterFoot: 0,
        customer: { from: -26, at: 12, on: 52 },
        basket: { dx: 13, rise: 26 },
        benchLegs: centres.flatMap((x) => [x - 19, x + 19]),
        wheel,
        beltUpper: [
            [from, -(2 * wheel + 3)],
            [to, -(2 * wheel + 3)],
        ],
        beltLower: [
            [to, -3],
            [from, -3],
        ],
        wires: [from, ...centres, to],
        sag: 4,
        boiler: 22,
        pipe: [
            [from, -28],
            [to, -28],
        ],
    },
};
