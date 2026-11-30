import { basketSigns } from "#/presentation/visitor/ground/presenters/galleries/gallerySigns.ts";
import {
    ceilingAt,
    type CutGeometry,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    at,
    faint,
    group,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Layer 4, Services: one long bench, a basket on a rope in each vault. Every
 * 6s, 2s apart, each basket takes one thing up through the vault and is gone: a
 * sealed paper, a key, a ledger.
 */
/** A basket at dx carrying the sign of vault `index`. */
export function basket(dx: number, index: number): readonly Shape[] {
    return [
        path(`M${dx - 10} -24q10 -13 20 0`),
        solid(`M${dx - 11} -24h22l-2.5 9h-17z`),
        group(
            { transform: `translate(${dx} -31) scale(.8)` },
            basketSigns[index % basketSigns.length] ?? [],
        ),
    ];
}

/** One vault: the rope from the ceiling, and the basket rising with its sign. */
function basketVault(cut: CutGeometry, index: number): readonly Shape[] {
    const { dx, rise } = cut.gallery.basket;
    const ceiling = ceilingAt(cut, dx);
    const style = `--up:${-rise}px;animation-delay:${-index * 2}s`;
    return [
        faint(`M${dx} -15V${ceiling}`),
        path(`M${dx - 6} ${ceiling + 0.5}h12`),
        group({ class: "rise", style }, basket(dx, index)),
    ];
}

export function benchGallery(cut: CutGeometry): readonly Shape[] {
    const { centres, from, to, benchLegs } = cut.gallery;
    return [
        path(`M${from} -15H${to}M${from} -12H${to}`),
        path(benchLegs.map((x) => `M${x} -12v12`).join("")),
        ...centres.map((x, index) => at(x, 0, basketVault(cut, index))),
    ];
}
