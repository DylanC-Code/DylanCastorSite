/**
 * One room of floor IV: a layer (a gallery across the cut) or a crossing (a
 * shaft through every layer). An open room links to its page; a room coming
 * later is not a link. Its drawing is fixed by its id.
 */
export type GroundRoomState =
    | { readonly state: "open"; readonly href: string }
    | { readonly state: "later" };

export type GroundRoomViewModel = {
    readonly id: string;
    readonly name: string;
    /** Its few words, under its name. */
    readonly line: string;
} & GroundRoomState;

/** A layer: a room with its number, 5 at the street, 1 at the bottom. */
export type GroundLayerViewModel = GroundRoomViewModel & {
    readonly number: number;
    /** "Layer 5". */
    readonly label: string;
};
