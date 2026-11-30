import {
    type CutGeometry,
    floorOf,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    faint,
    path,
    type Shape,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/** The gallery's floor: a line, a faint line 5 under it, ticks every 28. */
export function galleryFloor(
    cut: CutGeometry,
    index: number,
): readonly Shape[] {
    const yf = floorOf(cut, index);
    const [from = 0] = cut.bays[0] ?? [];
    const { floorTo, ticks } = cut.frame;
    const count = Math.floor((floorTo - from - 16) / 28) + 1;
    const marks = times(count, (tick) => `M${from + 16 + tick * 28} ${yf}v5`);
    return [
        path(`M${from} ${yf}H${floorTo}`),
        faint(`M${from} ${yf + 5}H${floorTo}`),
        ...(ticks ? [faint(marks)] : []),
    ];
}
