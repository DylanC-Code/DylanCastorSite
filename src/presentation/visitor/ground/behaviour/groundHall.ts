import { initGroundLoops } from "#/presentation/visitor/ground/behaviour/groundLoops.ts";
import { initRoomPick } from "#/presentation/visitor/ground/behaviour/roomPick.ts";
import { initSectionLights } from "#/presentation/visitor/ground/behaviour/sectionLights.ts";

/**
 * Floor IV's hall in the browser: the loops pause out of view, a section lights
 * its room, a picked room sends the visitor there. Without this script every
 * open room is a plain link and the visitor stands at the lift.
 */
export function initGroundHall(root: HTMLElement): void {
    initGroundLoops(root);
    initSectionLights(root);
    initRoomPick(root);
}
