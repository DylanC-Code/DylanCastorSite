import { describe, expect, it } from "vitest";

import { accessibilityProblems, sideOverflow } from "./pageChecks.ts";
import { desktop, openSite, phone, siteUrl } from "./servedSite.ts";

/**
 * Floor IV's hall in the fixture build (bun run build:fixture), as the data
 * ships it, every room "later", and with Deliver open: a lit room is a link,
 * its section says "Open →", a closed room is not a link.
 */
const fixture = {
    ...desktop,
    build: "fixture",
    reducedMotion: "reduce",
} as const;

describe("floor IV with every room coming later", () => {
    it("links to no room, in the picture or the sections", async () => {
        const site = await openSite(fixture);
        await site.page.goto(`${siteUrl}/infrastructure`, {
            waitUntil: "load",
        });
        expect(await site.page.innerText("h1")).toBe("Infrastructure.");
        expect(
            await site.page.locator("a[data-room], a[data-card]").count(),
        ).toBe(0);
        expect(await site.page.locator(".ground-room.is-later").count()).toBe(
            18,
        );
        expect(await site.page.locator(".ground-card.is-later").count()).toBe(
            9,
        );
        expect(await accessibilityProblems(site.page)).toStrictEqual([]);
        await site.browser.close();
    });

    it("keeps the picture out of the tab order, under one label", async () => {
        const site = await openSite(fixture);
        await site.page.goto(`${siteUrl}/infrastructure`, {
            waitUntil: "load",
        });
        const label = await site.page.getAttribute(
            "[data-ground-cut]",
            "aria-label",
        );
        expect(label).toBe(
            "The ground under the street, cut open: five layers and four crossings",
        );
        expect(
            await site.page.getAttribute("nav.ground-sections", "aria-label"),
        ).toBe("Topics on this floor");
        await site.browser.close();
    });
});

describe("floor IV with Deliver open", () => {
    it("lights Deliver as a link in both pictures and on its card", async () => {
        const site = await openSite(fixture);
        await site.page.goto(`${siteUrl}/fixture/deliver-open`, {
            waitUntil: "load",
        });
        const rooms = site.page.locator('a[data-room="deliver"]');
        expect(await rooms.count()).toBe(2);
        expect(await rooms.first().getAttribute("href")).toBe(
            "/fixture/rooms/deliver",
        );
        expect(await rooms.first().getAttribute("tabindex")).toBe("-1");
        expect(await rooms.first().getAttribute("aria-hidden")).toBe("true");
        await site.browser.close();
    });

    it('says "Open →" on Deliver\'s card, a link, the others not', async () => {
        const site = await openSite(fixture);
        await site.page.goto(`${siteUrl}/fixture/deliver-open`, {
            waitUntil: "load",
        });
        const card = site.page.getByRole("link", { name: /^Deliver/u });
        expect(await card.textContent()).toContain("Open →");
        expect(
            await site.page.locator("a[data-room], a[data-card]").count(),
        ).toBe(3);
        expect(await accessibilityProblems(site.page)).toStrictEqual([]);
        await site.browser.close();
    });

    it("opens the room's page at once on a phone", async () => {
        const site = await openSite({ ...phone, build: "fixture" });
        await site.page.goto(`${siteUrl}/fixture/deliver-open`, {
            waitUntil: "load",
        });
        expect(await sideOverflow(site.page)).toBe(0);
        await site.page.tap(
            '[data-ground-tall] a[data-room="deliver"] .hit >> nth=0',
        );
        await site.page.waitForURL(`${siteUrl}/fixture/rooms/deliver`);
        expect(site.page.url()).toBe(`${siteUrl}/fixture/rooms/deliver`);
        await site.browser.close();
    });
});
