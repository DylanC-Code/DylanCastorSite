import brandsJson from "#/content/brands.json";
import floor4Json from "#/content/floor4.json";
import { floorsContent } from "#/content/floors.ts";
import {
    dataLine,
    formErrorWords,
    noScriptEmail,
} from "#/content/formWords.ts";
import { home } from "#/content/home.ts";
import type { GroundHallViewModel } from "#/presentation/visitor/ground/viewmodels/GroundHallViewModel.ts";
import type {
    GroundLayerViewModel,
    GroundRoomViewModel,
} from "#/presentation/visitor/ground/viewmodels/GroundRoomViewModel.ts";

/**
 * Floor IV's hall, "The ground", from the floor IV handoff's `floor4.json`,
 * kept as delivered: change words only there. A room that opens gets "state":
 * "open" and its slug, as in floor1.json, and links to the floor's href and its
 * slug. "Or email me directly", the data line and the failure sentences are the
 * site's own, shared by the three forms.
 */
type RoomJson =
    | (typeof floor4Json.layers)[number]
    | (typeof floor4Json.crossings)[number];

const floorHref =
    floorsContent.floors.find((floor) => floor.id === "ground")?.href ?? "";

function roomOf(room: RoomJson): GroundRoomViewModel {
    const { id, name, line } = room;
    if ("slug" in room && typeof room.slug === "string") {
        return {
            id,
            name,
            line,
            state: "open",
            href: `${floorHref}/${room.slug}`,
        };
    }
    return { id, name, line, state: "later" };
}

function layerOf(
    layer: (typeof floor4Json.layers)[number],
): GroundLayerViewModel {
    const label = floor4Json.picture.layer.replace(
        "{number}",
        String(layer.number),
    );
    return { ...roomOf(layer), number: layer.number, label };
}

const { head, sign, picture, sections, ask, phone } = floor4Json;
const [title = ""] = head.title;
const [askTitle = "", askItalic = ""] = ask.title;
const [sentTag = "", sentFirst = "", sentSecond = ""] = ask.telegram.sent;
const [plainBefore = "", plainLabel = ""] = brandsJson.ask.plain;
const layers = floor4Json.layers.map(layerOf);
const crossings = floor4Json.crossings.map(roomOf);
const { telegram } = ask;

export const groundHall: GroundHallViewModel = {
    head: { title: [title, ""], intro: head.intro },
    sign: { ...sign, rightShort: phone.signRight },
    hint: picture.hint,
    hintShort: phone.hint,
    picture: {
        label: picture.label,
        open: picture.open,
        later: picture.later,
        layers,
        crossings,
    },
    sections: {
        navLabel: picture.navLabel,
        layersTitle: sections.layers,
        crossingsTitle: sections.crossings,
        open: sections.open,
        later: sections.later,
        layers,
        crossings,
    },
    ask: {
        title: [askTitle, askItalic],
        lead: ask.lead,
        engravingLabel: ask.engravingLabel,
        telegram: {
            to: telegram.to,
            tag: telegram.tag,
            fields: {
                messageLabel: telegram.messageLabel,
                messagePlaceholder: telegram.messagePlaceholder,
                replyLabel: telegram.replyLabel,
                replyPlaceholder: telegram.replyPlaceholder,
                fromLabel: telegram.fromLabel,
                fromPlaceholder: telegram.fromPlaceholder,
            },
            send: telegram.send,
            sent: [sentTag, sentFirst, sentSecond],
            again: telegram.again,
            plain: { before: plainBefore, label: plainLabel },
            emailHref: home.header.action.href,
            dataLine,
            errors: formErrorWords,
            noScript: noScriptEmail,
        },
    },
};
