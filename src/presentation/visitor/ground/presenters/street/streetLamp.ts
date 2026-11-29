import { figure } from "#/presentation/visitor/ground/presenters/figures.ts";
import { round } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    group,
    halo,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/** Desktop: a street lamp at x, flickering. */
export function streetLamp(x: number, street: number): readonly Shape[] {
    return [
        path(
            `M${x} ${street}V${street - 84}M${x - 5} ${street}h10M${x - 3} ${street - 84}h6M${x - 9} ${street - 60}h18`,
        ),
        halo([x, street - 96, 44], "flick"),
        solid(`M${x - 6} ${street - 84}l-3 -19h18l-3 19z`),
        path(`M${x - 11} ${street - 103}l11 -8l11 8`),
    ];
}

/**
 * Desktop: the passer-by in a beanie, walking from x 350 to x 1010 and back,
 * 33s each way, turning round at each end.
 */
export function passerBy(street: number): Shape {
    const k = 0.5;
    return group({ class: "stroll wk fb", style: "--dx:660px;--dur:66s" }, [
        group(
            {
                transform: `translate(350 ${round(street - 108 * k)}) scale(${k})`,
            },
            figure("beanie"),
        ),
    ]);
}
