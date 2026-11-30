import { describe, expect, it } from "vitest";

import { desktop, type OpenedSite, openSite, siteUrl } from "./servedSite.ts";

/**
 * The visitor's trip on floor IV's desktop picture, in the fixture build with
 * every room open: the lift for a layer, the street for a shaft, then the
 * room's page. With reduced motion the link is followed at once.
 */
function visitorAt(site: OpenedSite): Promise<string> {
    return site.page.evaluate<string>(
        'getComputedStyle(document.querySelector("[data-visitor]")).transform',
    );
}

async function pick(site: OpenedSite, selector: string): Promise<void> {
    await site.page.goto(`${siteUrl}/fixture/all-open`, { waitUntil: "load" });
    await site.page.locator("[data-ground-cut]").scrollIntoViewIfNeeded();
    await site.page.click(selector, { position: { x: 40, y: 40 } });
}

describe("the visitor's trip", () => {
    it("rides the lift down to a layer, then opens its page", async () => {
        const site = await openSite({ ...desktop, build: "fixture" });
        await pick(site, '[data-ground-cut] a[data-room="cluster"] .hit');
        await site.page.waitForTimeout(500);
        expect(await visitorAt(site)).toMatch(/^matrix\(1, 0, 0, 1, 0, [1-9]/u);
        expect(
            await site.page.getAttribute("[data-ground-cut]", "class"),
        ).toContain("is-dim");
        await site.page.waitForURL(`${siteUrl}/fixture/rooms/cluster`);
        expect(site.page.url()).toBe(`${siteUrl}/fixture/rooms/cluster`);
        await site.browser.close();
    });
});

describe("the visitor's trip to a crossing", () => {
    it("walks along the street to a shaft, then opens its page", async () => {
        const site = await openSite({ ...desktop, build: "fixture" });
        await pick(
            site,
            '[data-ground-cut] a[data-room="deliver"] .hit >> nth=1',
        );
        await site.page.waitForTimeout(500);
        expect(await visitorAt(site)).toMatch(
            /^matrix\(1, 0, 0, 1, [1-9][\d.]*, 0\)/u,
        );
        expect(
            await site.page.evaluate<string>(
                'getComputedStyle(document.querySelector("[data-ground-cut] .stroll")).opacity',
            ),
        ).toBe("0");
        await site.page.waitForURL(`${siteUrl}/fixture/rooms/deliver`);
        expect(site.page.url()).toBe(`${siteUrl}/fixture/rooms/deliver`);
        await site.browser.close();
    });

    it("sets off from a section too", async () => {
        const site = await openSite({ ...desktop, build: "fixture" });
        await site.page.goto(`${siteUrl}/fixture/all-open`, {
            waitUntil: "load",
        });
        await site.page.getByRole("link", { name: /^Watch/u }).click();
        await site.page.waitForTimeout(400);
        expect(await visitorAt(site)).not.toBe("none");
        await site.page.waitForURL(`${siteUrl}/fixture/rooms/watch`);
        expect(site.page.url()).toBe(`${siteUrl}/fixture/rooms/watch`);
        await site.browser.close();
    });

    it("follows the link at once with reduced motion", async () => {
        const site = await openSite({
            ...desktop,
            build: "fixture",
            reducedMotion: "reduce",
        });
        await pick(site, '[data-ground-cut] a[data-room="machines"] .hit');
        await site.page.waitForURL(`${siteUrl}/fixture/rooms/machines`, {
            timeout: 500,
        });
        expect(site.page.url()).toBe(`${siteUrl}/fixture/rooms/machines`);
        await site.browser.close();
    });
});
