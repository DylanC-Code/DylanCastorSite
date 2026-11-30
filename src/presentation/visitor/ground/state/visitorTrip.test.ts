import { describe, expect, it } from "vitest";

import {
    atTheLift,
    needleFor,
    type Spot,
    tripLegs,
} from "#/presentation/visitor/ground/state/visitorTrip.ts";

const layer3 = { x: 0, y: 284 };
const layer4 = { x: 0, y: 376 };
const deliver = { x: 270, y: 0 };
const recover = { x: 798, y: 0 };

/** Where each leg of the trip ends, in order. */
function stops(from: Spot, to: Spot): readonly Spot[] {
    return tripLegs(from, to).map((leg) => leg.to);
}

describe("one leg of the visitor's trip", () => {
    it("rides the lift straight down to a layer", () => {
        const [ride] = tripLegs(atTheLift, layer3);
        expect(ride).toStrictEqual({
            to: layer3,
            ms: Math.round((284 / 300) * 1000),
            strides: 0,
            facingLeft: false,
        });
    });

    it("walks to a shaft as on floor I: 300 a second, whole strides", () => {
        const [walk] = tripLegs(atTheLift, deliver);
        expect(walk).toStrictEqual({
            to: deliver,
            ms: 2 * 460,
            strides: 2,
            facingLeft: false,
        });
    });

    it("takes about 2.7s to walk to Recover", () => {
        const [walk] = tripLegs(atTheLift, recover);
        expect(walk).toMatchObject({ ms: 6 * 460, strides: 6 });
    });

    it("never takes less than 0.35s", () => {
        const [ride] = tripLegs(atTheLift, { x: 0, y: 30 });
        expect(ride).toMatchObject({ ms: 350 });
    });

    it("turns the dial's needle to the layer", () => {
        expect(needleFor(null)).toBe(-62);
        expect(needleFor(0)).toBe(-38);
        expect(needleFor(2)).toBe(12);
        expect(needleFor(4)).toBe(62);
    });
});

describe("the order of the visitor's legs", () => {
    it("rides up first when he is down a layer and a crossing is picked", () => {
        expect(stops(layer3, deliver)).toStrictEqual([atTheLift, deliver]);
    });

    it("walks back first, facing left, when a layer is picked", () => {
        expect(stops(deliver, layer3)).toStrictEqual([atTheLift, layer3]);
        const [back] = tripLegs(deliver, layer3);
        expect(back).toMatchObject({ facingLeft: true });
    });

    it("walks on from one shaft to the next without going back", () => {
        expect(stops(deliver, recover)).toStrictEqual([recover]);
    });

    it("rides from one layer to another without going up", () => {
        expect(stops(layer3, layer4)).toStrictEqual([layer4]);
    });

    it("does nothing when he is there, and goes home in one leg", () => {
        expect(stops(deliver, deliver)).toStrictEqual([]);
        expect(stops(layer3, atTheLift)).toStrictEqual([atTheLift]);
    });
});
