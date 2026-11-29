import { round } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";

/**
 * A drawing of floor IV as data: SVG elements with their attributes, drawn by
 * Shapes.astro. The classes are the handoff's: `l` a line, `s` a shape (the
 * line filled with the ground), `f` a faint line, `cu` a copper part, `dk` the
 * dark of a shaft, `g` the ground with no line, `halo` a lamp's light.
 */
type Attributes = Readonly<Record<string, string | number>>;

export interface Shape {
    readonly tag: "path" | "rect" | "circle" | "g";
    readonly attrs: Attributes;
    readonly children?: readonly Shape[];
}

/** X, y, width, height. */
type Box = readonly [number, number, number, number];
/** Cx, cy, r. */
type Round = readonly [number, number, number];

export function path(d: string, cls = "l", more: Attributes = {}): Shape {
    return { tag: "path", attrs: { d, class: cls, ...more } };
}

export function faint(d: string): Shape {
    return path(d, "f");
}

export function solid(d: string): Shape {
    return path(d, "s");
}

export function box(
    [x, y, width, height]: Box,
    cls = "s",
    more: Attributes = {},
): Shape {
    return { tag: "rect", attrs: { x, y, width, height, class: cls, ...more } };
}

export function dot(
    [cx, cy, r]: Round,
    cls = "s",
    more: Attributes = {},
): Shape {
    return { tag: "circle", attrs: { cx, cy, r, class: cls, ...more } };
}

/** A lamp's light: the halo gradient (GroundDefs.astro), dimmed with the room. */
export function halo(round3: Round, cls = "", delay = 0): Shape {
    return dot(round3, `halo ${cls}`.trim(), delayed(delay));
}

/** A plain light of the halo gradient, never dimmed. */
export function glow(round3: Round, cls = "", delay = 0): Shape {
    return dot(round3, `glow-light ${cls}`.trim(), delayed(delay));
}

/** An animation started `seconds` ago (a negative delay), or none. */
export function delayed(seconds: number): Attributes {
    return seconds === 0 ? {} : { style: `animation-delay:${seconds}s` };
}

export function group(attrs: Attributes, children: readonly Shape[]): Shape {
    return { tag: "g", attrs, children };
}

export function at(x: number, y: number, children: readonly Shape[]): Shape {
    return group({ transform: `translate(${x} ${y})` }, children);
}

/** N path pieces, one per index, joined. */
export function times(count: number, piece: (index: number) => string): string {
    return Array.from({ length: count }, (_, index) => piece(index)).join("");
}

/** A line hanging from one point to the next, sagging between them. */
export function sagging(xs: readonly number[], y: number, sag: number): string {
    const [first = 0, ...rest] = xs;
    const hangs = rest.map((x, index) => {
        const span = x - (xs[index] ?? x);
        return `q${round(span / 2)} ${sag} ${span} 0`;
    });
    return `M${first} ${y}${hangs.join("")}`;
}
