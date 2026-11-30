import { basket } from "#/presentation/visitor/ground/presenters/galleries/benchGallery.ts";
import { boiler } from "#/presentation/visitor/ground/presenters/galleries/boilersGallery.ts";
import { clerk } from "#/presentation/visitor/ground/presenters/galleries/counterGallery.ts";
import { pole } from "#/presentation/visitor/ground/presenters/galleries/polesGallery.ts";
import { wheel } from "#/presentation/visitor/ground/presenters/galleries/wheelsGallery.ts";
import { shaftHeads } from "#/presentation/visitor/ground/presenters/shaftScene.ts";
import {
    faint,
    group,
    path,
    type Shape,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The small drawings of the sections (handoff, drawings/section_*.svg): for a
 * layer, one of its great things on its line (viewBox -56 -58 112 60); for a
 * crossing, its head on the street (viewBox -46 -98 92 99). The same things as
 * in the picture, drawn by the same functions.
 */
const floor = path("M-56 0h112");

const layerDrawings: readonly (readonly Shape[])[] = [
    [
        path("M-56 -20h112M-56 -17h112"),
        path("M-24 -20V-40a24 12 0 0 1 48 0V-20"),
        ...clerk(),
        floor,
    ],
    [
        path("M-56 -15h112M-56 -12h112M-34 -12v12M34 -12v12"),
        faint("M0 -30V-58"),
        ...basket(0, 0),
        floor,
    ],
    [
        path("M-56 -53h112", "l belt"),
        path("M56 -3h-112", "l belt"),
        ...wheel({ r: 25, turn: "spin", on: [[20], [200]] }),
    ],
    [
        path("M-56 -49q28 5 56 0q28 5 56 0M-56 -39q28 5 56 0q28 5 56 0"),
        ...pole(),
        faint("M-56 0h112"),
    ],
    [path("M-56 -30h112M-56 -26h112"), ...boiler(24, false)],
];

export function layerDrawing(index: number): readonly Shape[] {
    return layerDrawings[index] ?? [];
}

export function crossingDrawing(index: number): readonly Shape[] {
    const head = group({ transform: "scale(.86)" }, shaftHeads[index] ?? []);
    return [head, path("M-46 0h92")];
}
