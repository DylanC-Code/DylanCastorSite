import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    at,
    box,
    faint,
    path,
    type Shape,
    sagging,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Layer 2, Network: a telegraph pole in each vault, two wires swinging from one
 * to the next. A bright point travels along each wire: 2.4s one way on the
 * upper wire, 3.1s the other way on the lower one.
 */
export function pole(): readonly Shape[] {
    const insulators: readonly (readonly [number, number])[] = [
        [-14, -47],
        [14, -47],
        [-9, -37],
        [9, -37],
    ];
    return [
        box([-1.8, -51, 3.6, 51]),
        path("M-9 0h18"),
        box([-17, -47, 34, 2.6]),
        box([-11, -37, 22, 2.6]),
        faint("M0 -34l-9 -10M0 -34l9 -10"),
        ...insulators.map(([dx, y]) =>
            solid(`M${dx - 2.2} ${y}h4.4l-.9 -4.5h-2.6z`),
        ),
    ];
}

/** A wire and its travelling point; `back` runs the point the other way. */
export function wire(d: string, back: boolean): readonly Shape[] {
    const style = back
        ? "animation-direction:reverse;animation-duration:3.1s"
        : "";
    return [path(d), path(d, "pulse", style === "" ? {} : { style })];
}

export function polesGallery(cut: CutGeometry): readonly Shape[] {
    const { centres, wires, sag } = cut.gallery;
    return [
        ...wire(sagging(wires, -51, sag), false),
        ...wire(sagging(wires, -41, sag), true),
        ...centres.map((x) => at(x, 0, pole())),
    ];
}
