import { dataOf } from "#/presentation/visitor/ground/behaviour/dataOf.ts";
import { watchForm } from "#/presentation/visitor/shared/message/behaviour/robotSigns.ts";
import { sendMessage } from "#/presentation/visitor/shared/message/behaviour/sendMessage.ts";
import {
    type MessageState,
    onWritingSide,
    post,
    sent,
    writeAnother,
} from "#/presentation/visitor/shared/message/state/messageState.ts";

interface Parts {
    readonly root: HTMLElement;
    readonly form: HTMLFormElement;
    readonly message: HTMLTextAreaElement;
    readonly reply: HTMLInputElement;
    readonly from: HTMLInputElement;
    readonly again: HTMLButtonElement;
    readonly news: HTMLElement;
}

/** One part of the telegram, by its `data-telegram-*` mark: missing is a bug. */
function part<T extends Element>(
    root: HTMLElement,
    name: string,
    kind: new () => T,
): T {
    const found = root.querySelector(`[data-telegram-${name}]`);
    if (!(found instanceof kind)) {
        throw new TypeError(`The telegram has no ${name}`);
    }
    return found;
}

function partsOf(root: HTMLElement): Parts {
    return {
        root,
        form: part(root, "form", HTMLFormElement),
        message: part(root, "message", HTMLTextAreaElement),
        reply: part(root, "reply", HTMLInputElement),
        from: part(root, "from", HTMLInputElement),
        again: part(root, "again", HTMLButtonElement),
        news: part(root, "news", HTMLElement),
    };
}

/** What the live region says: sent or failed, in the page's own words. */
function newsFor(news: HTMLElement, state: MessageState): string {
    const said: Partial<Record<MessageState["phase"], string | undefined>> = {
        posted: dataOf(news, "posted"),
        failed: dataOf(news, "failed"),
    };
    return said[state.phase] ?? "";
}

/** Shows a state: the blank or "On the wire", what is marked, what is said. */
function render(parts: Parts, state: MessageState): void {
    const { root, form, again, reply, news } = parts;
    root.dataset["state"] = state.phase;
    form.inert = state.phase === "posted";
    again.inert = state.phase !== "posted";
    reply.setAttribute("aria-invalid", String(state.replyInvalid));
    root.querySelector("[data-telegram-reply-error]")?.toggleAttribute(
        "hidden",
        !state.replyInvalid,
    );
    root.querySelector("[data-telegram-failed]")?.toggleAttribute(
        "hidden",
        state.phase !== "failed",
    );
    news.textContent = newsFor(news, state);
}

/**
 * The telegram, upgraded: "Send it by wire" checks "Reply to", sends through
 * the site's one sendMessage(), then shows "On the wire" or says it failed.
 * Without this script the blank is hidden and "Email me at" shows instead.
 */
export function initTelegram(root: HTMLElement): void {
    const parts = partsOf(root);
    let state = onWritingSide;
    const signs = watchForm(parts.form);
    function show(next: MessageState): void {
        state = next;
        render(parts, next);
    }
    async function submit(): Promise<void> {
        show(post(state, parts.reply.value));
        if (state.phase !== "sending") {
            parts.reply.focus();
            return;
        }
        const { message, reply, from } = parts;
        const result = await sendMessage({
            message: message.value,
            replyTo: reply.value,
            from: from.value,
            ...signs(),
        });
        show(sent(state, result === "ok"));
    }
    parts.form.addEventListener("submit", (event) => {
        event.preventDefault();
        void submit();
    });
    parts.again.addEventListener("click", () => {
        parts.form.reset();
        show(writeAnother(state));
        parts.message.focus({ preventScroll: true });
    });
    parts.form.noValidate = true;
    show(state);
}
