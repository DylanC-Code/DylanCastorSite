import { describe, expect, it } from "vitest";

import {
    layerStop,
    shaftStop,
} from "#/presentation/visitor/ground/presenters/tripStops.ts";

describe("where the visitor stops", () => {
    it("rides down to each layer's floor, 78 under its top", () => {
        expect(layerStop(0)).toStrictEqual({ x: 0, y: 108 });
        expect(layerStop(4)).toStrictEqual({ x: 0, y: 476 });
    });

    it("stops with his left edge 81 left of a shaft's centre", () => {
        expect(shaftStop(0).x + 79.1).toBeCloseTo(339, 1);
        expect(shaftStop(3).x + 79.1).toBeCloseTo(867, 1);
        expect(shaftStop(1)).toMatchObject({ y: 0 });
    });
});
