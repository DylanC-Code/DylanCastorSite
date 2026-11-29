import { worker } from "#/presentation/visitor/ground/presenters/figures.ts";
import {
    smallWheel,
    wheel,
} from "#/presentation/visitor/ground/presenters/galleries/wheelsGallery.ts";
import {
    at,
    box,
    dot,
    faint,
    group,
    path,
    type Shape,
    solid,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Desktop only: the one object at the end of each layer's first vault, by the
 * first shaft (handoff, "The five galleries"). Floor at y 0, x absolute.
 */
/** The kiosk's three hanging sheets, on a faint line, each a little turned. */
const sheets = [
    faint("M-13 -25h26"),
    ...[4, -5, 3].map((turn, sheet) => {
        const left = -11 + sheet * 8;
        const transform = `rotate(${turn} ${left + 3} -25)`;
        return group({ transform }, [box([left, -24, 6, 8])]);
    }),
];

const kiosk = at(366, 0, [
    solid("M-19 -31q19 -17 38 0z"),
    path("M0 -39.5v-5M-3 -44.5h6"),
    box([-15, -31, 30, 31]),
    ...sheets,
]);

const porter = [
    at(360, 0, [
        path("M-12 0h10M-2 0L8 -34M4 -34h8"),
        dot([-4, -4, 4]),
        box([-13, -15, 12, 11]),
        box([-11, -25, 11, 10]),
        faint("M-13 -15l12 11M-11 -25l11 10"),
    ]),
    worker(382),
];

const oiler = [
    at(372, 0, wheel(smallWheel)),
    worker(338),
    path("M347 -22h7l5 -4"),
];

export function shield(y: number): Shape {
    return at(0, y, [
        solid("M-14 0h28v14q0 14 -14 21q-14 -7 -14 -21z"),
        faint("M-10 4h20v10q0 10 -10 16q-10 -6 -10 -16z"),
        faint("M0 4v25M-10 13h20"),
    ]);
}

const shieldPost = at(366, 0, [path("M0 0V-17M-9 0h18"), shield(-53)]);

const plan = at(366, 0, [
    path("M-12 -18L-16 0M12 -18L16 0M0 -18V-4"),
    box([-18, -46, 36, 28]),
    {
        tag: "rect",
        attrs: { x: -12, y: -33, width: 24, height: 8, rx: 4, class: "l" },
    },
    faint(
        `M4 -33v-4h5v4M-12 -22h24${times(2, (side) => `M${side === 0 ? -12 : 12} -24v4`)}M-15 -42h9`,
    ),
]);

/** Top to bottom: Applications, Services, Cluster, Network, Machines. */
export const firstVaults: readonly (readonly Shape[])[] = [
    [kiosk],
    porter,
    oiler,
    [shieldPost],
    [plan],
];
