import { endVaultX } from "#/presentation/visitor/ground/presenters/cutGeometry.ts";
import {
    figure,
    worker,
} from "#/presentation/visitor/ground/presenters/figures.ts";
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
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Desktop only: what stands in each layer's end vault, at x (1015): the way
 * out, three barrels, the small wheel where the belt turns back, a padlocked
 * box on a post, a heap of coal and the stoker.
 */
const leaver = group(
    { class: "leave wk", style: "--b:34px;animation-delay:-3.8s" },
    [
        group(
            { transform: "translate(-58 -43.2) scale(.4)" },
            figure("beanie"),
        ),
        box([-43, -24, 8, 7]),
        faint("M-39 -24v7"),
    ],
);

const wayOut = [
    path("M-15 0V-36a15 15 0 0 1 30 0V0z", "doorway"),
    halo([0, -30, 34]),
    path("M-15 0V-36a15 15 0 0 1 30 0V0"),
    faint("M-19 0V-36a19 19 0 0 1 38 0V0"),
    path("M-15 -5h8v-6h8v-6h8v-6h6"),
    leaver,
];

const barrels = (
    [
        [-15, -10],
        [15, -10],
        [0, -30],
    ] as const
).flatMap(([x, y]) => [
    {
        tag: "rect",
        attrs: {
            x: x - 14,
            y: y - 10,
            width: 28,
            height: 20,
            rx: 7,
            class: "s",
        },
    } as const,
    faint(`M${x - 6} ${y - 10}v20M${x + 6} ${y - 10}v20`),
    dot([x, y, 1.6], "l"),
]);

const lockedBox = [
    box([-12, -34, 24, 22]),
    box([-4, -26, 8, 7]),
    path("M-2.5 -26v-2.5a2.5 2.5 0 0 1 5 0v2.5"),
    path("M0 0V-12M-8 0h16"),
];

function coalAndStoker(x: number): readonly Shape[] {
    return [
        at(x - 12, 0, [
            solid("M-26 0q5 -15 15 -12q5 -9 14 -3q10 -3 15 15z"),
            faint("M-14 -5h4M-3 -9h5M6 -4h5M-6 -2h4"),
        ]),
        worker(x + 26, true),
        path(`M${x + 18} -24l-12 18M${x + 3} -4l5 -5l3 3l-5 5z`),
    ];
}

/** Top to bottom, standing in the end vault. */
const x = endVaultX;

export const endVaults: readonly (readonly Shape[])[] = [
    [at(x, 0, wayOut)],
    [at(x, 0, barrels)],
    [at(x, 0, wheel(smallWheel))],
    [at(x, 0, lockedBox)],
    coalAndStoker(x),
];
