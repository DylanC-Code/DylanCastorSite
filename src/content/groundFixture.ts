import { groundHall } from "#/content/groundHall.ts";
import type { GroundHallViewModel } from "#/presentation/visitor/ground/viewmodels/GroundHallViewModel.ts";
import type { GroundRoomViewModel } from "#/presentation/visitor/ground/viewmodels/GroundRoomViewModel.ts";

/**
 * A temporary fixture, built only by the fixture build (GROUND_FIXTURE): floor
 * IV with some rooms open, to prove the open state while every room of
 * floor4.json is "later". Its links lead to /fixture/rooms/{id}, an address
 * that is never a real page. Remove it when the first room opens for real.
 */
export const groundFixtureStates = {
    "deliver-open": ["deliver"],
    "all-open": [
        "applications",
        "services",
        "cluster",
        "network",
        "machines",
        "deliver",
        "watch",
        "secure",
        "recover",
    ],
} as const;

function opened<T extends GroundRoomViewModel>(
    room: T,
    open: readonly string[],
): T {
    return open.includes(room.id)
        ? { ...room, state: "open", href: `/fixture/rooms/${room.id}` }
        : room;
}

export function groundWithOpen(open: readonly string[]): GroundHallViewModel {
    const layers = groundHall.picture.layers.map((one) => opened(one, open));
    const crossings = groundHall.picture.crossings.map((one) =>
        opened(one, open),
    );
    return {
        ...groundHall,
        picture: { ...groundHall.picture, layers, crossings },
        sections: { ...groundHall.sections, layers, crossings },
    };
}
