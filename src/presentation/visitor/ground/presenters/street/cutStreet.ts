import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import type { Shape } from "#/presentation/visitor/ground/presenters/shapes.ts";
import { groundBeds } from "#/presentation/visitor/ground/presenters/street/groundBeds.ts";
import {
    building,
    liftShaft,
    needle,
} from "#/presentation/visitor/ground/presenters/street/streetHouse.ts";
import {
    passerBy,
    streetLamp,
} from "#/presentation/visitor/ground/presenters/street/streetLamp.ts";
import { desktopSky } from "#/presentation/visitor/ground/presenters/street/streetSky.ts";

/**
 * The desktop street, in the handoff's order of painting: behind the rooms the
 * beds, the sky and the lift shaft; in front of them the building with its
 * dial, the two street lamps (x 684 and 1046), the street line and the
 * passer-by.
 */
export function behindRooms(cut: CutGeometry): readonly Shape[] {
    return [...groundBeds(cut), ...desktopSky(cut.street), ...liftShaft(cut)];
}

export function overRooms(cut: CutGeometry): readonly Shape[] {
    const { street } = cut;
    return [
        ...building(street),
        needle(street),
        ...streetLamp(684, street),
        ...streetLamp(1046, street),
    ];
}

export function onTheStreet(cut: CutGeometry): readonly Shape[] {
    const { street, streetFrom, streetTo } = cut;
    return [
        {
            tag: "path",
            attrs: { class: "l", d: `M${streetFrom} ${street}H${streetTo}` },
        },
        passerBy(street),
    ];
}
