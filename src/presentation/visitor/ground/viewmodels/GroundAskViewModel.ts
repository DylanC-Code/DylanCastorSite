import type { TelegramViewModel } from "#/presentation/visitor/ground/viewmodels/TelegramViewModel.ts";

/** "A question about this floor?": its words, its engraving, its telegram. */
export interface GroundAskViewModel {
    /** The second part in italic, in the accent colour, on its own line. */
    readonly title: readonly [string, string];
    readonly lead: string;
    readonly engravingLabel: string;
    readonly telegram: TelegramViewModel;
}
