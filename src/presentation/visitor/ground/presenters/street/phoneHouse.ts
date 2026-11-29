import {
    box,
    dot,
    faint,
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The phone: a narrow house at the left of the street (x 6 to 80), one lit
 * window, a cornice, an arched door. The gentleman stands by its door
 * (GroundTall.astro): on a phone nobody travels.
 */
export function phoneHouse(street: number): readonly Shape[] {
    return [
        box([6, -4, 74, street + 4], "g"),
        path(`M6 0V${street}M80 0V${street}`),
        path("M6 50H80"),
        faint("M6 54H80"),
        halo([43, 20, 34], "flick"),
        box([31, -6, 24, 44], "l"),
        faint("M43 -6v44"),
        solid(`M16 ${street}V${street - 36}a13 13 0 0 1 26 0V${street}z`),
        faint(`M20 ${street}V${street - 35}a9 9 0 0 1 18 0V${street}`),
        dot([36, street - 20, 1.3], "cu"),
    ];
}
