import {
    type CutGeometry,
    floorOf,
    layerCount,
    layerTop,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    dot,
    faint,
    halo,
    path,
    type Shape,
    solid,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Desktop: the building, plain (x 34 to 322): three upper windows with a single
 * bar, the middle one lit; a cornice; a shop window under a straight awning;
 * the lift door with a half-round dial over it (its needle turns to the layer
 * the lift goes to); the hanging sign (its monogram is the site's cipher,
 * placed by GroundCut.astro). And the lift shaft under it.
 */
function window(x: number, width: number, lit: boolean): readonly Shape[] {
    return [
        ...(lit ? [halo([x, 28, 54], "flick")] : []),
        box([x - width / 2, -6, width, 62], lit ? "l" : "s"),
        faint(`M${x} -6v62`),
    ];
}

export function building(street: number): readonly Shape[] {
    return [
        box([34, -4, 288, street + 4], "g"),
        path(`M34 0V${street}M322 0V${street}`),
        path(`M58 ${street}V${street - 76}H114V${street}`),
        solid(`M68 ${street - 76}a18 18 0 0 1 36 0z`),
        path(`M322 ${street - 132}h30M322 ${street - 120}q16 0 22 -12`),
        faint(`M348 ${street - 132}v8`),
        dot([348, street - 110, 14]),
        dot([348, street - 110, 10.5], "f"),
        path("M34 76H322"),
        faint("M34 80H322"),
        ...window(88, 46, false),
        ...window(178, 46, true),
        ...window(268, 46, false),
        box([150, street - 80, 140, 68]),
        solid(`M144 ${street - 97}h152l-6 13h-140z`),
    ];
}

/** The needle over the lift door, turned by the trip (`data-needle`). */
export function needle(street: number): Shape {
    return path(`M86 ${street - 76}V${street - 91}`, "l needle", {
        "data-dial-needle": "",
        style: `transform-origin:86px ${street - 76}px`,
    });
}

/** The lift shaft from the street to the bottom, its wall cut at each floor. */
export function liftShaft(cut: CutGeometry): readonly Shape[] {
    const { street, bottom } = cut;
    const walls = Array.from({ length: layerCount }, (_, index) => {
        const from = index === 0 ? street : floorOf(cut, index - 1) + 5;
        return `M114 ${from}V${layerTop(cut, index) + cut.spring}`;
    }).join("");
    const ticks = times(Math.floor((bottom - street) / 22), (q) => {
        const y = street + 16 + q * 22;
        return `M58 ${y}h5M109 ${y}h5`;
    });
    return [
        box([58, street, 56, bottom - street], "dk"),
        path(
            `M58 ${street}V${bottom}${walls}M114 ${floorOf(cut, layerCount - 1) + 5}V${bottom}`,
        ),
        faint(`M72 ${street}V${bottom}M100 ${street}V${bottom}`),
        faint(ticks),
    ];
}

/** The lift cage (50 × 66) and its rope, which reaches far above. */
export function cage(street: number): readonly Shape[] {
    return [
        solid(`M61 ${street}V${street - 66}H111V${street}z`),
        faint(
            `M61 ${street - 58}h50M67 ${street}V${street - 66}M105 ${street}V${street - 66}`,
        ),
        faint(`M86 ${street - 66}V${street - 700}`),
    ];
}
