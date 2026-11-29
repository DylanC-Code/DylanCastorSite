import { initGroundLoops } from "#/presentation/visitor/ground/behaviour/groundLoops.ts";
import { initRoomPick } from "#/presentation/visitor/ground/behaviour/roomPick.ts";
import { initSectionLights } from "#/presentation/visitor/ground/behaviour/sectionLights.ts";
import { initTelegram } from "#/presentation/visitor/ground/behaviour/telegram.ts";

/**
 * Floor IV's hall in the browser: the loops pause out of view, a section lights
 * its room, a picked room sends the visitor there, the telegram sends. Without
 * this script every open room is a plain link, the visitor stands at the lift,
 * and the telegram gives way to "Email me at".
 */
export function initGroundHall(root: HTMLElement): void {
    initGroundLoops(root);
    initSectionLights(root);
    initRoomPick(root);
    const telegram = root.querySelector("[data-telegram]");
    if (telegram instanceof HTMLElement) {
        initTelegram(telegram);
    }
}
