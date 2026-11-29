import { describe, expect, it } from "vitest";

import { cutGeometry } from "#/presentation/visitor/ground/presenters/cutGeometry.ts";
import {
    ceilingAt,
    type CutGeometry,
    floorOf,
    layerCount,
    layerTop,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import { tallGeometry } from "#/presentation/visitor/ground/presenters/tallGeometry.ts";

const cuts: [string, CutGeometry][] = [
    ["desktop", cutGeometry],
    ["phone", tallGeometry],
];

/** The widest of a gallery's great things, from its centre. */
function widest(cut: CutGeometry): number {
    const { hatch, wheel, boiler } = cut.gallery;
    return Math.max(hatch, wheel + 2, boiler + 6);
}

/** Each great thing, and the middle vault it stands in. */
const things = cuts.flatMap(([name, cut]) =>
    cut.gallery.centres.map((centre, index) => {
        const [from = 0, to = 0] = cut.bays[index + 1] ?? [];
        return { name, centre, from, to, half: widest(cut) };
    }),
);

/** Each shaft, and the walls of the two vaults on either side. */
function wallAfter(cut: CutGeometry, bay: number): number {
    const [, to = 0] = cut.bays[bay] ?? [];
    return to;
}

function wallBefore(cut: CutGeometry, bay: number): number {
    const [from = cut.width] = cut.bays[bay] ?? [];
    return from;
}

const shafts = cuts.flatMap(([name, cut]) =>
    cut.shafts.map((x, index) => ({
        name,
        x,
        half: cut.shaftHalf,
        before: wallAfter(cut, index),
        after: wallBefore(cut, index + 1),
    })),
);

describe("the cut's great things", () => {
    it.each(things)(
        "stand in the middle of their own vault ($name, x $centre)",
        ({ centre, from, to, half }) => {
            expect(centre).toBe((from + to) / 2);
            expect(centre - half).toBeGreaterThanOrEqual(from);
            expect(centre + half).toBeLessThanOrEqual(to);
        },
    );
});

describe("the cut's shafts", () => {
    it.each(shafts)(
        "run between two vaults ($name, x $x)",
        ({ x, half, before, after }) => {
            expect(x - half).toBeGreaterThanOrEqual(before);
            expect(x + half).toBeLessThanOrEqual(after);
        },
    );
});

describe.each(cuts)("the %s cut", (_, cut) => {
    it("has three great things in three middle vaults", () => {
        expect(cut.gallery.centres).toHaveLength(3);
        expect(cut.shafts).toHaveLength(4);
    });

    it("lays the five layers from under the street to the bottom", () => {
        expect(layerTop(cut, 0)).toBeGreaterThan(cut.street + cut.cobbles);
        expect(layerTop(cut, layerCount)).toBe(cut.bottom);
        expect(floorOf(cut, layerCount - 1)).toBeLessThan(cut.bottom);
        expect(cut.bottom).toBeLessThan(cut.height);
    });

    it("keeps a vault's ceiling above the great wheels", () => {
        const top = -(cut.floor - cut.spring) - cut.rise;
        expect(ceilingAt(cut, 0)).toBe(top);
        expect(-(2 * cut.gallery.wheel + 3)).toBeGreaterThan(top);
    });

    it("keeps the joining lines inside the picture", () => {
        const { from, to, wires } = cut.gallery;
        expect(from).toBeGreaterThan(0);
        expect(to).toBeLessThan(cut.width);
        expect(Math.min(...wires)).toBeGreaterThan(0);
        expect(Math.max(...wires)).toBeLessThan(cut.width);
    });
});
