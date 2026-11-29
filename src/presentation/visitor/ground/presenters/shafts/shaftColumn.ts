import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    faint,
    path,
    type Shape,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * A shaft: a dark column from the street to the bottom, a line on each side,
 * and on desktop short ticks down its walls. Painted over the galleries, so a
 * gallery's line runs behind it.
 */
export function shaftColumn(cut: CutGeometry, x: number): readonly Shape[] {
    const { street, bottom, shaftHalf: half } = cut;
    const height = bottom - street;
    const ticks = cut.frame.ticks
        ? [
              faint(
                  times(Math.floor((height - 8) / 11), (q) => {
                      const y = street + 10 + q * 11;
                      const [left, right] = q % 2 === 1 ? [4, -7] : [7, -4];
                      return `M${x - half} ${y}h${left}M${x + half} ${y}h${right}`;
                  }),
              ),
          ]
        : [];
    return [
        box([x - half, street, 2 * half, height], "dk"),
        box([x - half, street, 2 * half, height], "wash"),
        ...ticks,
        path(
            `M${x - half} ${street}V${bottom}M${x + half} ${street}V${bottom}`,
        ),
    ];
}

/**
 * The window a load is seen through: the shaft, and `above` over the street.
 * Its rope starts far higher, so its top end never comes into view.
 */
export function shaftWindow(
    cut: CutGeometry,
    x: number,
    above: number,
): Readonly<Record<"x" | "y" | "width" | "height", number>> {
    const { street, bottom, shaftHalf } = cut;
    return {
        x: x - shaftHalf,
        y: street - above,
        width: 2 * shaftHalf,
        height: bottom - street + above,
    };
}
