import { dataOf } from "#/presentation/visitor/ground/behaviour/dataOf.ts";

/**
 * A section and its room light together: the mouse over a card lights its room
 * in the picture, and leaving it puts the light back. A picked room keeps its
 * card lit (roomPick.ts). There is no hover on a phone.
 */
function lightRoom(root: HTMLElement, id: string | undefined): void {
    for (const room of root.querySelectorAll("[data-room]")) {
        room.classList.toggle("is-lit", dataOf(room, "room") === id);
    }
}

export function initSectionLights(root: HTMLElement): void {
    for (const card of root.querySelectorAll("[data-card]")) {
        card.addEventListener("pointerenter", () => {
            lightRoom(root, dataOf(card, "card"));
        });
        card.addEventListener("pointerleave", () => {
            lightRoom(root, "");
        });
    }
}
