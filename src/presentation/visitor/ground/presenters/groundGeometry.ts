import type {
    CrossingGeometry,
    FrameGeometry,
} from "#/presentation/visitor/ground/presenters/cutParts.ts";

/**
 * The shape of the cut, whatever its size: the street, five layers of vaults
 * one under the other, four shafts through them, the bedrock. The desktop
 * picture (cutGeometry.ts) and the phone's (tallGeometry.ts) are two sets of
 * these numbers; every drawing is a function of them.
 */
export type Point = readonly [number, number];

/** A gallery's own numbers, its floor at y 0 (handoff, "The five galleries"). */
export interface GalleryGeometry {
    /** Where the three great things stand. */
    readonly centres: readonly number[];
    /** Where the line that joins them (counter, bench, pipe) starts and ends. */
    readonly from: number;
    readonly to: number;
    /** Applications: the hatch's half width, the customer's walk. */
    readonly hatch: number;
    readonly counterFoot: number;
    readonly customer: {
        readonly from: number;
        readonly at: number;
        readonly on: number;
    };
    /** Services: the basket's place from the vault's middle, its rise. */
    readonly basket: { readonly dx: number; readonly rise: number };
    readonly benchLegs: readonly number[];
    /** Cluster: the wheels' radius and the belt's two runs. */
    readonly wheel: number;
    readonly beltUpper: readonly Point[];
    readonly beltLower: readonly Point[];
    /** Network: where the two wires hang, and how much they sag. */
    readonly wires: readonly number[];
    readonly sag: number;
    /** Machines: the boilers' radius, the pipe (it may rise at its end). */
    readonly boiler: number;
    readonly pipe: readonly Point[];
}

export interface CutGeometry {
    readonly crossing: CrossingGeometry;
    readonly frame: FrameGeometry;
    readonly width: number;
    readonly height: number;
    /** The street line, and where it is drawn from and to. */
    readonly street: number;
    readonly streetFrom: number;
    readonly streetTo: number;
    readonly cobbles: number;
    readonly layerTop: number;
    readonly layerHeight: number;
    /** A gallery's floor, under its layer's top. */
    readonly floor: number;
    /** A vault springs this far under its layer's top, and rises. */
    readonly spring: number;
    readonly rise: number;
    /** The faint outer arc, this far further out. */
    readonly outer: number;
    /** The vaults of a layer, left to right: [from, to]. */
    readonly bays: readonly Point[];
    readonly shafts: readonly number[];
    readonly shaftHalf: number;
    /** The bottom of the galleries; the bedrock line under it. */
    readonly bottom: number;
    readonly gallery: GalleryGeometry;
}

export const layerCount = 5;

/** The top of layer `index`, 0 the top layer (Applications). */
export function layerTop(cut: CutGeometry, index: number): number {
    return cut.layerTop + index * cut.layerHeight;
}

/** The floor of layer `index`'s galleries. */
export function floorOf(cut: CutGeometry, index: number): number {
    return layerTop(cut, index) + cut.floor;
}

/** The height of a middle vault's ceiling at dx from its middle, floor at 0. */
export function ceilingAt(cut: CutGeometry, dx: number): number {
    const [from = 0, to = 0] = cut.bays[1] ?? [];
    const half = (to - from) / 2;
    const arch = Math.sqrt(Math.max(0, 1 - (dx / half) ** 2));
    return round(-(cut.floor - cut.spring) - cut.rise * arch);
}

/** One decimal, as the drawings are written. */
export function round(value: number): number {
    return Math.round(value * 10) / 10;
}
