import { GROUND_FIXTURE } from "astro:env/server";

import {
    groundFixtureStates,
    groundWithOpen,
} from "#/content/groundFixture.ts";
import { groundHall } from "#/content/groundHall.ts";
import type { GroundHallViewModel } from "#/presentation/visitor/ground/viewmodels/GroundHallViewModel.ts";

/**
 * Floor IV is built out of sight (floor IV handoff): `bun run dev` and the
 * fixture build show its hall at /infrastructure; the site's own build keeps
 * the closed curtain, with its noindex, out of the sitemap, until a room of
 * floor4.json opens. Dev and the fixture build also show the fixture's states
 * at /fixture/{state}.
 */
const inSight = import.meta.env.DEV || GROUND_FIXTURE;

/** The ground's hall when it is in sight, for floor `floorId`. */
export function groundHallFor(
    floorId: string,
): GroundHallViewModel | undefined {
    return inSight && floorId === "ground" ? groundHall : undefined;
}

export interface GroundFixturePath {
    readonly params: { state: string };
    readonly props: { hall: GroundHallViewModel };
}

export function groundFixturePaths(): GroundFixturePath[] {
    if (!inSight) {
        return [];
    }
    return Object.entries(groundFixtureStates).map(([state, open]) => ({
        params: { state },
        props: { hall: groundWithOpen(open) },
    }));
}
