import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    craneHead,
    craneLoad,
} from "#/presentation/visitor/ground/presenters/shafts/craneShaft.ts";
import {
    dialHead,
    dialLights,
} from "#/presentation/visitor/ground/presenters/shafts/dialShaft.ts";
import {
    gateHead,
    grilles,
} from "#/presentation/visitor/ground/presenters/shafts/gateShaft.ts";
import { shaftWindow } from "#/presentation/visitor/ground/presenters/shafts/shaftColumn.ts";
import {
    bucket,
    ladder,
    wellHead,
} from "#/presentation/visitor/ground/presenters/shafts/wellShaft.ts";
import type { Shape } from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Each crossing's drawing, left to right (Deliver, Watch, Secure, Recover): its
 * head, drawn around its foot at (0, 0), and what goes down its shaft at x,
 * seen through a clip window when it hangs from a rope.
 */
export const shaftHeads: readonly (readonly Shape[])[] = [
    craneHead,
    dialHead,
    gateHead,
    wellHead,
];

export interface ShaftInside {
    readonly shapes: readonly Shape[];
    readonly window: ReturnType<typeof shaftWindow> | null;
}

/** Where a shaft stands, and the id of its clip window. */
export interface ShaftPlace {
    readonly x: number;
    readonly clip: string;
}

export function shaftInside(
    index: number,
    cut: CutGeometry,
    { x, clip }: ShaftPlace,
): ShaftInside {
    const { crate, well } = cut.crossing;
    const inside: readonly ShaftInside[] = [
        {
            shapes: [craneLoad(cut, x, clip)],
            window: shaftWindow(cut, x, crate.clipAbove),
        },
        { shapes: dialLights(cut, x), window: null },
        { shapes: grilles(cut, x), window: null },
        {
            shapes: [...ladder(cut, x), bucket(cut, x, clip)],
            window: shaftWindow(cut, x, well.clipAbove),
        },
    ];
    const found = inside[index];
    if (found === undefined) {
        throw new RangeError(`floor IV has no crossing ${index}`);
    }
    return found;
}
