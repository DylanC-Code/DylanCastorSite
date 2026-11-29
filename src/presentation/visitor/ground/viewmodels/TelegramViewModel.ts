import type { LinkViewModel } from "#/presentation/shared/design_system/link/viewmodels/LinkViewModel.ts";
import type { FormErrorsViewModel } from "#/presentation/visitor/shared/message/viewmodels/FormErrorsViewModel.ts";
import type { NoScriptEmailViewModel } from "#/presentation/visitor/shared/message/viewmodels/NoScriptEmailViewModel.ts";

/** The blank's three fields: labels and examples. */
export interface TelegramFieldsViewModel {
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly replyLabel: string;
    readonly replyPlaceholder: string;
    readonly fromLabel: string;
    readonly fromPlaceholder: string;
}

/**
 * The telegram, the site's third form: a blank on paper, sent by the same
 * sendMessage() as the postcard and the letter slot.
 */
export interface TelegramViewModel {
    /** "To Dylan Castor". */
    readonly to: string;
    /** "Floor IV · by wire". */
    readonly tag: string;
    readonly fields: TelegramFieldsViewModel;
    readonly send: string;
    /** Once sent: small caps, then two lines. */
    readonly sent: readonly [string, string, string];
    readonly again: string;
    /** "Or" then the email link ("email me directly"). */
    readonly plain: { readonly before: string; readonly label: string };
    readonly emailHref: string;
    readonly dataLine: LinkViewModel;
    readonly errors: FormErrorsViewModel;
    readonly noScript: NoScriptEmailViewModel;
}
