import type { Spot } from "#/presentation/visitor/ground/state/visitorTrip.ts";

/**
 * The parts of the desktop picture the visitor's trip moves: the visitor, the
 * turn that faces him the way he walks, the lift cage, the dial's needle.
 */
export interface TripParts {
    readonly picture: SVGSVGElement;
    readonly visitor: SVGGElement;
    readonly turn: SVGGElement;
    readonly cage: SVGGElement;
    readonly needle: SVGPathElement;
}

function part<T extends Element>(
    picture: SVGSVGElement,
    mark: string,
    kind: abstract new () => T,
): T {
    const found = picture.querySelector(`[${mark}]`);
    if (!(found instanceof kind)) {
        throw new TypeError(`Floor IV's picture has no ${mark}`);
    }
    return found;
}

export function tripPartsOf(picture: SVGSVGElement): TripParts {
    return {
        picture,
        visitor: part(picture, "data-visitor", SVGGElement),
        turn: part(picture, "data-turn", SVGGElement),
        cage: part(picture, "data-cage", SVGGElement),
        needle: part(picture, "data-dial-needle", SVGPathElement),
    };
}

/** Where a room sends him (its data-stop-x and data-stop-y). */
export function stopOf(room: SVGElement): Spot {
    const x = Number(room.dataset["stopX"] ?? 0);
    const y = Number(room.dataset["stopY"] ?? 0);
    return { x, y };
}

/** Where he stands now, mid-trip included. */
export function standingAt(visitor: SVGGElement): Spot {
    const { e, f } = new DOMMatrixReadOnly(getComputedStyle(visitor).transform);
    return { x: e, y: f };
}

export function translate({ x, y }: Spot): string {
    return `translate(${x}px, ${y}px)`;
}
