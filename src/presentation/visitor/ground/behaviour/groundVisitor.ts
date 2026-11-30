import {
    standingAt,
    stopOf,
    type TripParts,
    translate,
} from "#/presentation/visitor/ground/behaviour/tripParts.ts";
import {
    type Leg,
    needleFor,
    type Spot,
    tripLegs,
} from "#/presentation/visitor/ground/state/visitorTrip.ts";

/**
 * The lift eases in and out (handoff); a walk keeps a steady pace, with a short
 * ease at each end, so his feet keep up with the street (Dylan, 30 Nov: floor
 * I's walk).
 */
const ride = "cubic-bezier(.45, 0, .2, 1)";
const walk = "cubic-bezier(.3, .05, .7, .95)";

/** The cage rides with him, never along the street. */
function cageAt({ y }: Spot): string {
    return translate({ x: 0, y });
}

/** Moves the visitor and the cage by one leg; true once he is there. */
/** Faces him the way he goes; on the street, sets his strides going. */
function setOff({ visitor, turn }: TripParts, leg: Leg): void {
    turn.classList.toggle("is-facing-left", leg.facingLeft);
    visitor.classList.toggle("is-walking", leg.strides > 0);
    visitor.style.setProperty("--strides", String(leg.strides));
}

function standStill({ visitor, turn }: TripParts): void {
    visitor.classList.remove("is-walking");
    turn.classList.remove("is-facing-left");
}

async function play(parts: TripParts, from: Spot, leg: Leg): Promise<boolean> {
    const { visitor, cage } = parts;
    setOff(parts, leg);
    const easing = leg.strides > 0 ? walk : ride;
    const timing = { duration: leg.ms, easing };
    const steps = [
        { transform: translate(from) },
        { transform: translate(leg.to) },
    ];
    const moving = visitor.animate(steps, timing);
    cage.animate(
        [{ transform: cageAt(from) }, { transform: cageAt(leg.to) }],
        timing,
    );
    const arrived = await moving.finished.then(
        () => true,
        () => false,
    );
    standStill(parts);
    return arrived;
}

/** Stops any trip under way and pins him where he stands. */
function halt(parts: TripParts): Spot {
    const here = standingAt(parts.visitor);
    const running = [
        ...parts.visitor.getAnimations(),
        ...parts.cage.getAnimations(),
    ];
    for (const one of running) {
        one.cancel();
    }
    pin(parts, here);
    return here;
}

function pin({ visitor, cage }: TripParts, spot: Spot): void {
    visitor.style.setProperty("transform", translate(spot));
    cage.style.setProperty("transform", cageAt(spot));
}

/** The next leg, once the one before it has arrived; null once one did not. */
async function then(
    parts: TripParts,
    before: Promise<Spot | null>,
    leg: Leg,
): Promise<Spot | null> {
    const from = await before;
    if (from === null) {
        return null;
    }
    const arrived = await play(parts, from, leg);
    pin(parts, arrived ? leg.to : standingAt(parts.visitor));
    return arrived ? leg.to : null;
}

/**
 * Takes the visitor to a room, leg after leg, the dial's needle turning to its
 * layer; true once he is there, false when another trip took over.
 */
export async function travelTo(
    parts: TripParts,
    room: SVGElement,
): Promise<boolean> {
    const layer = room.dataset["needle"];
    parts.needle.style.setProperty(
        "--needle",
        `${layer ?? needleFor(null)}deg`,
    );
    const from = halt(parts);
    const legs = tripLegs(from, stopOf(room));
    const there = await legs.reduce(
        (before: Promise<Spot | null>, leg) => then(parts, before, leg),
        Promise.resolve<Spot | null>(from),
    );
    return there !== null;
}
