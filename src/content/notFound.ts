import { floorsContent } from "#/content/floors.ts";
import notFoundJson from "#/content/notFound.json";
import type { PageMeta } from "#/content/pageMeta.ts";
import { pair } from "#/content/topicWords.ts";
import type { NotFoundPageViewModel } from "#/presentation/visitor/not_found/viewmodels/NotFoundPageViewModel.ts";

/**
 * The page shown when an address does not exist, from the not found handoff's
 * `notFound.json`, kept as delivered. The left board leads to the main home,
 * the right one to floor I.
 */
const { meta, title, intro, boards, label } = notFoundJson;
const floorOne =
    floorsContent.floors.find((floor) => floor.id === "storefront")?.href
    ?? "/";

export const notFoundMeta: PageMeta = meta;

export const notFoundPage: NotFoundPageViewModel = {
    title: pair(title),
    intro,
    signpost: {
        boards: pair(boards.map((board) => board.name)),
        captions: pair(boards.map((board) => board.caption)),
        label,
        links: ["/", floorOne],
    },
};
