import { describe, expect, it } from "vitest";

import { desktop, type OpenedSite, openSite, siteUrl } from "./servedSite.ts";

/**
 * Floor IV's telegram, the site's third form, in the fixture build: it posts
 * what the other two forms post to the form Worker (stood in for here, so no
 * message is ever sent), says it failed when refused, "On the wire" when sent,
 * and gives way to "Email me at" without script.
 */
async function write(site: OpenedSite, replyTo: string): Promise<void> {
    await site.page.goto(`${siteUrl}/infrastructure`, { waitUntil: "load" });
    await site.page.fill(
        "[data-telegram-message]",
        "Our servers need a restore.",
    );
    await site.page.fill("[data-telegram-reply]", replyTo);
    await site.page.fill("[data-telegram-from]", "Ada, Example Ltd");
    await site.page.click(".telegram-form .telegram-button");
}

const fixture = {
    ...desktop,
    build: "fixture",
    reducedMotion: "reduce",
} as const;

describe("the telegram", () => {
    it("marks a wrong reply address and sends nothing", async () => {
        const site = await openSite(fixture);
        await write(site, "not an address");
        expect(await site.page.isVisible("[data-telegram-reply-error]")).toBe(
            true,
        );
        expect(site.posted).toStrictEqual([]);
        await site.browser.close();
    });

    it("says it failed when the Worker refuses", async () => {
        const site = await openSite({ ...fixture, mail: "refused" });
        await write(site, "ada@example.com");
        await site.page.waitForSelector("[data-telegram-failed]:not([hidden])");
        expect(
            await site.page.getAttribute("[data-telegram]", "data-state"),
        ).toBe("failed");
        await site.browser.close();
    });
});

describe("the telegram, sent", () => {
    it("posts the three fields and the robot signs, then says it is on the wire", async () => {
        const site = await openSite({ ...fixture, mail: "sent" });
        await write(site, "ada@example.com");
        await site.page.waitForSelector(".telegram-sent", { state: "visible" });
        expect(await site.page.textContent(".telegram-words")).toBe(
            "I will reply to your email.",
        );
        expect(site.posted).toMatchObject([
            {
                message: "Our servers need a restore.",
                replyTo: "ada@example.com",
                from: "Ada, Example Ltd",
                website: "",
            },
        ]);
        await site.page.click("[data-telegram-again]");
        expect(await site.page.inputValue("[data-telegram-message]")).toBe("");
        await site.browser.close();
    });

    it("gives way to the email address without script", async () => {
        const site = await openSite({ ...fixture, javaScriptEnabled: false });
        await site.page.goto(`${siteUrl}/fixture/deliver-open`, {
            waitUntil: "load",
        });
        expect(await site.page.isVisible("[data-telegram]")).toBe(false);
        expect(await site.page.isVisible(".ground-ask .no-script-email")).toBe(
            true,
        );
        expect(
            await site.page.getAttribute('a[data-card="deliver"]', "href"),
        ).toBe("/fixture/rooms/deliver");
        await site.browser.close();
    });
});
