/**
 * The parts of a cut's geometry that differ between the desktop and the phone
 * beyond the layout: how the frame is drawn, and the shafts' sizes.
 */
/** Two numbers: a point, or a pair of values. */
type Point = readonly [number, number];

/** How the frame of the cut is drawn at this size (handoff and PHONE.md). */
export interface FrameGeometry {
    /** The wavy edges of the beds: points, and two waves added. */
    readonly waves: {
        readonly step: number;
        readonly count: number;
        readonly amplitude: Point;
        readonly frequency: Point;
    };
    /** The broken bedrock line, and the rock under it. */
    readonly rock: {
        readonly count: number;
        readonly step: number;
        readonly spread: number;
        readonly jag: number;
        readonly depth: number;
    };
    /** Masonry joints in the first vault and the others; 0 draws none. */
    readonly joints: Point;
    /** The first vault starts flush against the lift shaft. */
    readonly flushFirst: boolean;
    /** The floor line of a layer runs to here; ticks every 28 or none. */
    readonly floorTo: number;
    readonly ticks: boolean;
    /** The wash a room takes under the mouse: x and width. */
    readonly wash: Point;
    readonly hit: Point;
    readonly lamp: {
        readonly stem: number;
        readonly half: number;
        readonly depth: number;
        readonly haloDrop: number;
        readonly halo: number;
        readonly firstHalo: number;
        /** Where the first vault's lamp hangs; null: in its middle. */
        readonly firstX: number | null;
        /** How many vaults have a lamp, from the left. */
        readonly vaults: number;
    };
}

/** What goes down the shafts, and where their names and links sit. */
export interface CrossingGeometry {
    /** The heads stand on the street at this size. */
    readonly headScale: number;
    /** Name and state baselines, above the street. */
    readonly nameAbove: number;
    readonly stateAbove: number;
    /** What a click reaches: around the head, and down the shaft. */
    readonly hitHead: Point;
    readonly hitShaft: number;
    /** Deliver: the crate on its hook; the rope starts `ropeTop` above. */
    readonly crate: {
        readonly ropeTop: number;
        readonly clipAbove: number;
        readonly hook: number;
        readonly hookHalf: number;
        readonly slingTop: number;
        readonly slingHalf: number;
        readonly boxTop: number;
        readonly half: number;
        readonly height: number;
        readonly glow: number;
        readonly seal: number;
        readonly ring: number;
        /** It stops this far above the deepest floor. */
        readonly above: number;
    };
    /** Watch: a light at the middle of each layer. */
    readonly light: {
        readonly r: number;
        readonly glow: number;
        readonly stalk: number;
    };
    /** Secure: the bars of a grille, and its knob. */
    readonly grille: {
        readonly bars: readonly number[];
        readonly knob: number;
    };
    /** Recover: the ladder, and the bucket on its line. */
    readonly well: {
        readonly ladderHalf: number;
        readonly rungStep: number;
        readonly ropeTop: number;
        readonly clipAbove: number;
        readonly hook: number;
        readonly bailHalf: number;
        readonly bailTop: number;
        readonly bailPeak: number;
        readonly half: number;
        readonly height: number;
        readonly taper: number;
        readonly above: number;
    };
}
