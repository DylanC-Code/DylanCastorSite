import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { desktop, openSite, siteUrl } from "./servedSite.ts";

/**
 * Floor IV is built out of sight (floor IV handoff): the site's own build keeps
 * the closed curtain at /infrastructure, hidden from search and out of the
 * sitemap, and holds neither its hall nor the fixture's pages.
 */
describe("floor IV in the site's build", () => {
    it("still shows the closed curtain, with its noindex", async () => {
        const site = await openSite({ ...desktop, reducedMotion: "reduce" });
        await site.page.goto(`${siteUrl}/infrastructure`, {
            waitUntil: "load",
        });
        expect(await site.page.locator(".closed-card").count()).toBe(1);
        expect(await site.page.locator("[data-ground]").count()).toBe(0);
        expect(
            await site.page.getAttribute('meta[name="robots"]', "content"),
        ).toBe("noindex");
        await site.browser.close();
    });

    it("leaves /infrastructure out of the sitemap", () => {
        const sitemap = readFileSync("dist/sitemap-0.xml", "utf8");
        expect(sitemap).not.toContain("/infrastructure");
    });

    it("builds none of the fixture's pages", () => {
        expect(existsSync("dist/fixture")).toBe(false);
        expect(readFileSync("dist/infrastructure.html", "utf8")).not.toContain(
            "ground-cut",
        );
    });
});
