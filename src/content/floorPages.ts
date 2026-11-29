import { closedFloors } from "#/content/closedFloors.ts";
import { floorHalls } from "#/content/floorHalls.ts";
import { groundHallFor } from "#/content/groundPages.ts";
import type { ClosedFloorViewModel } from "#/presentation/visitor/floor/viewmodels/ClosedFloorViewModel.ts";
import type { FloorHallViewModel } from "#/presentation/visitor/floor/viewmodels/FloorHallViewModel.ts";
import type { GroundHallViewModel } from "#/presentation/visitor/ground/viewmodels/GroundHallViewModel.ts";

/**
 * What a floor's page shows: floor I's hall, floor IV's own hall (in dev and
 * the fixture build only, groundPages.ts), or the closed curtain of a floor not
 * written yet.
 */
export type FloorPageContent =
    | { readonly kind: "hall"; readonly hall: FloorHallViewModel }
    | { readonly kind: "ground"; readonly ground: GroundHallViewModel }
    | { readonly kind: "closed"; readonly closed: ClosedFloorViewModel };

function closedOf(floorId: string): FloorPageContent {
    const closed = closedFloors[floorId];
    if (closed === undefined) {
        throw new Error(
            `Floor ${floorId} has neither a hall nor a closed curtain`,
        );
    }
    return { kind: "closed", closed };
}

export function floorPageOf(floorId: string): FloorPageContent {
    const hall = floorHalls[floorId];
    if (hall !== undefined) {
        return { kind: "hall", hall };
    }
    const ground = groundHallFor(floorId);
    return ground === undefined
        ? closedOf(floorId)
        : { kind: "ground", ground };
}
