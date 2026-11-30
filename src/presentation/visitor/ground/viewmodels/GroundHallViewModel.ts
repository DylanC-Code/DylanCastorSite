import type { FloorHallViewModel } from "#/presentation/visitor/floor/viewmodels/FloorHallViewModel.ts";
import type { GroundAskViewModel } from "#/presentation/visitor/ground/viewmodels/GroundAskViewModel.ts";
import type {
    GroundLayerViewModel,
    GroundRoomViewModel,
} from "#/presentation/visitor/ground/viewmodels/GroundRoomViewModel.ts";

/** The cut of the ground: its label, its words, its nine rooms. */
export interface GroundPictureViewModel {
    /** The one label of the picture, which is kept out of the tab order. */
    readonly label: string;
    readonly open: string;
    readonly later: string;
    /** Top to bottom: layer 5 first. */
    readonly layers: readonly GroundLayerViewModel[];
    /** Left to right: Deliver first. */
    readonly crossings: readonly GroundRoomViewModel[];
}

/** The sections under the picture: the page's nav of its nine rooms. */
export interface GroundSectionsViewModel {
    readonly navLabel: string;
    readonly layersTitle: string;
    readonly crossingsTitle: string;
    /** "Open →". */
    readonly open: string;
    readonly later: string;
    readonly layers: readonly GroundLayerViewModel[];
    readonly crossings: readonly GroundRoomViewModel[];
}

/**
 * Floor IV's hall, "The ground": floor I's head and sign, then its own picture
 * (the ground under the street, cut open), its sections and its ask.
 */
export interface GroundHallViewModel {
    readonly head: FloorHallViewModel["head"];
    readonly sign: FloorHallViewModel["sign"];
    /** The small line under the picture (desktop) and over the sign (phone). */
    readonly hint: string;
    readonly hintShort: string;
    readonly picture: GroundPictureViewModel;
    readonly sections: GroundSectionsViewModel;
    readonly ask: GroundAskViewModel;
}
