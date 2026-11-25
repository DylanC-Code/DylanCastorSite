import { describe, expect, it } from "vitest";

import { accessibilityProblems, sideOverflow } from "./pageChecks.ts";
import { desktop, openSite, phone, siteUrl } from "./servedSite.ts";

/**
 * The page shown when an address does not exist (not found handoff): a real
 * 404, hidden from search, and a signpost whose two boards lead back.
 */
describe("an unknown address", () => {
    it("answers 404 with the page", async () => {
        const site = await openSite(desktop);
        const answer = await site.page.goto(`${siteUrl}/nope`, {
            waitUntil: "load",
        });
        expect(answer?.status()).toBe(404);
        expect(await site.page.title()).toBe("Page not found · Dylan Castor");
        expect(await site.page.innerText("h1")).toBe(
            "This page does not exist.",
        );
        expect(
            await site.page.getAttribute('meta[name="robots"]', "content"),
        ).toBe("noindex");
        expect(await accessibilityProblems(site.page)).toStrictEqual([]);
        await site.browser.close();
    });

    it("fits a phone", async () => {
        const site = await openSite(phone);
        await site.page.goto(`${siteUrl}/nope`, { waitUntil: "load" });
        expect(await site.page.isVisible(".scene-signpost-phone")).toBe(true);
        expect(await sideOverflow(site.page)).toBe(0);
        await site.browser.close();
    });
});

describe("the signpost's boards", () => {
    it("lead where they say, the left to the main home", async () => {
        const site = await openSite(desktop);
        await site.page.goto(`${siteUrl}/nope`, { waitUntil: "load" });
        await site.page.click(".scene-signpost a.is-left .bd");
        await site.page.waitForURL(`${siteUrl}/`);
        expect(await site.page.title()).toBe(
            "Dylan Castor · Shopify & CRO engineer",
        );
        await site.browser.close();
    });

    it("lead where they say, the right to floor I", async () => {
        const site = await openSite(phone);
        await site.page.goto(`${siteUrl}/nope`, { waitUntil: "load" });
        await site.page.tap(".scene-signpost-phone a.is-right .bd");
        await site.page.waitForURL(`${siteUrl}/shopify-cro`);
        expect(await site.page.title()).toBe("Shopify & CRO · Dylan Castor");
        await site.browser.close();
    });

    it("are named by their own words", async () => {
        const site = await openSite(desktop);
        await site.page.goto(`${siteUrl}/nope`, { waitUntil: "load" });
        const signpost = site.page.locator(".scene-signpost");
        const left = signpost.getByRole("link", { name: /^The main home/u });
        const right = signpost.getByRole("link", { name: /^The storefront/u });
        expect(await left.getAttribute("href")).toBe("/");
        expect(await right.getAttribute("href")).toBe("/shopify-cro");
        await site.browser.close();
    });
});
