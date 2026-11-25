import type { SignpostViewModel } from "#/presentation/visitor/shared/signpost/viewmodels/SignpostViewModel.ts";
import type { TopicTitle } from "#/presentation/visitor/shared/topic/viewmodels/TopicHeadViewModel.ts";

/**
 * The page shown when an address does not exist: its title, the second part in
 * italic, the intro, and the signpost whose two boards lead back.
 */
export interface NotFoundPageViewModel {
    readonly title: TopicTitle;
    readonly intro: string;
    readonly signpost: SignpostViewModel & {
        readonly links: readonly [string, string];
    };
}
