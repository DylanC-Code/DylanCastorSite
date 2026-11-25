/**
 * The signpost's words: its two boards and their captions, left then right, the
 * drawing's label, and, when given, where each board leads.
 */
export interface SignpostViewModel {
    readonly boards: readonly [string, string];
    readonly captions: readonly [string, string];
    readonly label: string;
    /**
     * The address each board leads to, left then right: each board, with its
     * caption and its arrow, becomes one link. Without, it is a drawing.
     */
    readonly links?: readonly [string, string];
}
