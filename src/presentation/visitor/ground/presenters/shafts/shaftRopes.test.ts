import { describe, expect, it } from "vitest";

import { cutGeometry } from "#/presentation/visitor/ground/presenters/cutGeometry.ts";
import {
    type CutGeometry,
    floorOf,
    layerCount,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import { crateTravel } from "#/presentation/visitor/ground/presenters/shafts/craneShaft.ts";
import { shaftWindow } from "#/presentation/visitor/ground/presenters/shafts/shaftColumn.ts";
import { bucketTravel } from "#/presentation/visitor/ground/presenters/shafts/wellShaft.ts";
import { tallGeometry } from "#/presentation/visitor/ground/presenters/tallGeometry.ts";

/**
 * The crane's rope and the well's line are longer than the way down: at the
 * deepest point of their loop, their top end is still above the window they are
 * seen through (a fault on the phone, corrected on 29 Nov).
 */
const cuts: [string, CutGeometry][] = [
    ["desktop", cutGeometry],
    ["phone", tallGeometry],
];

describe.each(cuts)("the %s shafts", (_, cut) => {
    it("hide the top end of the crane's rope at the crate's deepest", () => {
        const { ropeTop, clipAbove } = cut.crossing.crate;
        const top = cut.street - ropeTop + crateTravel(cut);
        expect(top).toBeLessThan(shaftWindow(cut, 0, clipAbove).y);
    });

    it("hide the top end of the well's line at the bucket's deepest", () => {
        const { ropeTop, clipAbove } = cut.crossing.well;
        const top = cut.street - ropeTop + bucketTravel(cut);
        expect(top).toBeLessThan(shaftWindow(cut, 0, clipAbove).y);
    });

    it("take the crate and the bucket down to the deepest layer", () => {
        const deepest = floorOf(cut, layerCount - 1) - cut.street;
        expect(crateTravel(cut)).toBeGreaterThan(deepest - cut.layerHeight);
        expect(bucketTravel(cut)).toBeGreaterThan(deepest - cut.layerHeight);
    });
});
