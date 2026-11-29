import { figure } from "#/presentation/visitor/ground/presenters/figures.ts";
import type {
    CutGeometry,
    GalleryGeometry,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    at,
    box,
    dot,
    faint,
    glow,
    group,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Layer 5, Applications: one long counter through the three vaults, an arched
 * hatch and a clerk in each. Every 12s, 4s apart from vault to vault, a
 * customer walks up, is served (the hatch brightens), and walks on with his
 * parcel.
 */
export function clerk(): readonly Shape[] {
    return [
        solid("M-9 -22q0 -6 9 -6q9 0 9 6z"),
        dot([0, -32, 4.6]),
        path("M-4.8 -33.5q4.8 -5 9.6 0l3.5 1"),
    ];
}

/** A customer in a beanie from x, served at `at`, gone at `on`. */
export function customer(
    { from: x, at: served, on: gone }: GalleryGeometry["customer"],
    delay: number,
): Shape {
    const style = `--a:${served}px;--b:${gone}px;animation-delay:${delay}s`;
    return group({ class: "cust wk", style }, [
        group(
            { transform: `translate(${x - 12} -43.2) scale(.4)` },
            figure("beanie"),
        ),
        group({ class: "pk", style: `animation-delay:${delay}s` }, [
            box([x + 3, -24, 8, 7]),
            faint(`M${x + 7} -24v7`),
        ]),
    ]);
}

/** One vault: the counter's foot, the arched hatch, its light, the clerk. */
function hatchVault(gallery: GalleryGeometry, index: number): readonly Shape[] {
    const { hatch, counterFoot } = gallery;
    const foot = `M${-counterFoot} -17h${2 * counterFoot}`;
    return [
        ...(counterFoot > 0 ? [faint(foot)] : []),
        path(
            `M${-hatch} -20V-40a${hatch} ${hatch / 2} 0 0 1 ${2 * hatch} 0V-20`,
        ),
        glow([0, -34, hatch + 10], "sv", -index * 4),
        ...clerk(),
        customer(gallery.customer, -index * 4),
    ];
}

export function counterGallery(cut: CutGeometry): readonly Shape[] {
    const { centres, from, to } = cut.gallery;
    return [
        path(`M${from} -20H${to}M${from} -17H${to}`),
        box([from, -17, to - from, 17]),
        ...centres.map((x, index) => at(x, 0, hatchVault(cut.gallery, index))),
    ];
}
