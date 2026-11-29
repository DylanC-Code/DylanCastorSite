import {
    type CutGeometry,
    layerCount,
    layerTop,
    type Point,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    box,
    faint,
    path,
    type Shape,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * The ground between the street and the bedrock: the cobbles, then five beds
 * with wavy edges, one pattern each (dots, slanted hatch, dashes, pebbles,
 * cross-hatch: GroundDefs.astro); and the broken bedrock line under it all.
 */
function edge(cut: CutGeometry, y: number, bed: number): readonly Point[] {
    const { step, count, amplitude, frequency } = cut.frame.waves;
    const [a, b] = amplitude;
    const [p, q] = frequency;
    return Array.from({ length: count }, (_, n) => [
        cut.streetFrom + n * step,
        round(y + a * Math.sin(n * p + bed * 1.9) + b * Math.sin(n * q + bed)),
    ]);
}

function edgeY(cut: CutGeometry, index: number): number {
    if (index === 0) {
        return cut.street + cut.cobbles;
    }
    return index === layerCount ? cut.bottom + 2 : layerTop(cut, index) - 6;
}

function through(points: readonly Point[]): string {
    return points.map(([x, y]) => `${x} ${y}`).join("L");
}

export function groundBeds(cut: CutGeometry): readonly Shape[] {
    const edges = Array.from({ length: layerCount + 1 }, (_, index) =>
        edge(cut, edgeY(cut, index), index),
    );
    const cobbles = box(
        [
            cut.streetFrom,
            cut.street,
            cut.streetTo - cut.streetFrom,
            cut.cobbles,
        ],
        "cobbles",
    );
    const beds = Array.from({ length: layerCount }, (_, bed) => {
        const top = edges[bed] ?? [];
        const under = (edges[bed + 1] ?? []).toReversed();
        const fill = path(`M${through([...top, ...under])}z`, `bed bed-${bed}`);
        return bed === 0 ? [fill] : [fill, faint(`M${through(top)}`)];
    });
    return [cobbles, ...beds.flat()];
}

/** The broken bedrock line 8 under the bottom, the rock hatched under it. */
export function bedrock(cut: CutGeometry): readonly Shape[] {
    const { count, step, spread, jag, depth } = cut.frame.rock;
    const breaks = times(count, (q) => {
        const rise = (q % 2 === 1 ? jag : -jag) + (q % 3) - 1;
        return `l${step + ((q * 7) % spread)} ${rise}`;
    });
    return [
        path(`M${cut.streetFrom} ${cut.bottom + 8}${breaks}`),
        box(
            [
                cut.streetFrom,
                cut.bottom + 14,
                cut.streetTo - cut.streetFrom,
                depth,
            ],
            "rock",
        ),
    ];
}
