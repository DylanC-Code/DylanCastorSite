import { dataOf } from "#/presentation/visitor/ground/behaviour/dataOf.ts";
import { travelTo } from "#/presentation/visitor/ground/behaviour/groundVisitor.ts";
import {
    type TripParts,
    tripPartsOf,
} from "#/presentation/visitor/ground/behaviour/tripParts.ts";

/**
 * Desktop, from 768px: a click on an open room, in the picture or on its
 * section, lights it, dims the other rooms' lamps, and the visitor travels
 * there; the browser follows the room's link when he arrives. With reduced
 * motion, a key held for a new tab, or on a phone, the link is followed at
 * once, by the browser itself. A closed room is not a link: nothing moves.
 */
interface Pick {
    readonly id: string;
    readonly href: string;
    /** Picked on its section: the picture is brought into view first. */
    readonly fromCard: boolean;
}

/** A key held for a new tab or window. */
function modified(event: MouseEvent): boolean {
    return event.metaKey || event.ctrlKey || event.shiftKey;
}

function leftToTheBrowser(event: MouseEvent): boolean {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = !matchMedia("(min-width: 48rem)").matches;
    return reduced || phone || modified(event);
}

function linkOf(target: EventTarget | null): Element | null {
    return target instanceof Element
        ? target.closest("a[data-room], a[data-card]")
        : null;
}

function pickOf(link: Element): Pick | null {
    const id = dataOf(link, "room") ?? dataOf(link, "card");
    const href = link.getAttribute("href");
    if (id === undefined || href === null) {
        return null;
    }
    return { id, href, fromCard: dataOf(link, "card") !== undefined };
}

/**
 * He stands at the room a beat, feet together, before its page opens (Dylan, 30
 * Nov).
 */
function standAWhile(): Promise<void> {
    return new Promise((done) => {
        setTimeout(done, 300);
    });
}

/** Lights the picked room and its section, dims the other rooms' lamps. */
function light(root: HTMLElement, picture: SVGSVGElement, id: string): void {
    for (const room of picture.querySelectorAll("[data-room]")) {
        room.classList.toggle("is-picked", dataOf(room, "room") === id);
    }
    for (const card of root.querySelectorAll("[data-card]")) {
        card.classList.toggle("is-lit", dataOf(card, "card") === id);
    }
    picture.classList.add("is-dim");
}

async function go(
    root: HTMLElement,
    parts: TripParts,
    pick: Pick,
): Promise<void> {
    const room = parts.picture.querySelector(`a[data-room="${pick.id}"]`);
    if (!(room instanceof SVGAElement)) {
        return;
    }
    if (pick.fromCard) {
        parts.picture.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    light(root, parts.picture, pick.id);
    if (await travelTo(parts, room)) {
        await standAWhile();
        location.assign(pick.href);
    }
}

export function initRoomPick(root: HTMLElement): void {
    const picture = root.querySelector("[data-ground-cut]");
    if (!(picture instanceof SVGSVGElement)) {
        return;
    }
    const parts = tripPartsOf(picture);
    root.addEventListener("click", (event) => {
        const link = linkOf(event.target);
        const pick = link === null ? null : pickOf(link);
        if (pick === null || leftToTheBrowser(event)) {
            return;
        }
        event.preventDefault();
        void go(root, parts, pick);
    });
}
