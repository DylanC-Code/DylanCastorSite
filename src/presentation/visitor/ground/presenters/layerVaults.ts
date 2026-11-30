import {
    type CutGeometry,
    floorOf,
    layerTop,
    type Point,
    round,
} from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import {
    faint,
    halo,
    path,
    type Shape,
    solid,
    times,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * A layer's vaults: the ground cut out behind them with their faint outer arc
 * and joints, their outline, one lamp at the top of each (not the end vault),
 * and the gallery's floor. A closed layer's lamps are drawn out.
 */
interface Vault {
    readonly bay: Point;
    /** Where it springs, and its floor. */
    readonly ys: number;
    readonly yf: number;
    /** It is the first vault, against the lift shaft (desktop). */
    readonly flush: boolean;
    readonly joints: number;
    readonly first: boolean;
    /** Its lamp's flicker starts this many seconds in (a negative delay). */
    readonly delay: number;
}

function vaultsOf(cut: CutGeometry, index: number): readonly Vault[] {
    const ys = layerTop(cut, index) + cut.spring;
    const yf = floorOf(cut, index);
    const [first, others] = cut.frame.joints;
    return cut.bays.map((bay, n) => ({
        bay,
        ys,
        yf,
        flush: n === 0 && cut.frame.flushFirst,
        joints: n === 0 ? first : others,
        first: n === 0,
        delay: round(-(index * 5 + n) * 0.7),
    }));
}

function joints(
    cut: CutGeometry,
    { bay: [from, to], ys, joints: count }: Vault,
): string {
    const [rx, cx] = [(to - from) / 2, (from + to) / 2];
    const { rise, outer } = cut;
    return times(Math.max(0, count - 1), (step) => {
        const theta = (Math.PI * (step + 1)) / count;
        const [c, s] = [Math.cos(theta), Math.sin(theta)];
        const inner = `${round(cx - rx * c)} ${round(ys - rise * s)}`;
        return `M${inner}L${round(cx - (rx + outer) * c)} ${round(ys - (rise + outer) * s)}`;
    });
}

/** Where the outer arc starts: at the vault's wall, or flush (desktop). */
function outerStart(
    cut: CutGeometry,
    { bay: [from], ys, yf, flush }: Vault,
): {
    readonly left: number;
    readonly top: number;
    readonly start: string;
} {
    if (flush) {
        const top = ys - cut.outer;
        return {
            left: from,
            top,
            start: `M${from} ${yf}V${ys}L${from} ${top}`,
        };
    }
    const left = from - cut.outer;
    return { left, top: ys, start: `M${left} ${yf}V${ys}` };
}

function vaultBack(cut: CutGeometry, vault: Vault): readonly Shape[] {
    const {
        bay: [from, to],
        ys,
        yf,
    } = vault;
    const { rise, outer } = cut;
    const { left, top, start } = outerStart(cut, vault);
    const arc = `A${(to - from) / 2 + outer} ${rise + outer} 0 0 1 ${to + outer} ${ys}`;
    return [
        path(`${start}${arc}V${yf}z`, "g"),
        faint(`M${left} ${top}${arc}`),
        ...(vault.joints > 0 ? [faint(joints(cut, vault))] : []),
    ];
}

/** Behind the vaults: the ground cut out, outer arcs, joints. */
export function vaultBacks(cut: CutGeometry, index: number): readonly Shape[] {
    return vaultsOf(cut, index).flatMap((vault) => vaultBack(cut, vault));
}

/** The vaults' outlines, filled with the ground. */
export function vaultInks(cut: CutGeometry, index: number): readonly Shape[] {
    return vaultsOf(cut, index).map(({ bay: [from, to], ys, yf }) =>
        solid(
            `M${from} ${yf}V${ys}A${(to - from) / 2} ${cut.rise} 0 0 1 ${to} ${ys}V${yf}z`,
        ),
    );
}

function lamp(cut: CutGeometry, vault: Vault): readonly Shape[] {
    const {
        bay: [from, to],
        ys,
        first,
    } = vault;
    const { lamp: sizes } = cut.frame;
    const [rx, cx] = [(to - from) / 2, (from + to) / 2];
    const x = first ? (sizes.firstX ?? cx) : cx;
    const y = round(ys - cut.rise * Math.sqrt(1 - ((x - cx) / rx) ** 2)) + 1;
    const light = first ? sizes.firstHalo : sizes.halo;
    const width = 2 * sizes.half;
    return [
        halo([x, y + sizes.haloDrop, light], "flick", vault.delay),
        path(`M${x} ${y}v${sizes.stem}`),
        path(
            `M${x - sizes.half} ${y + sizes.stem}h${width}l2.5 ${sizes.depth}h${-(width + 5)}z`,
            "cu lamp",
        ),
    ];
}

/** One lamp at the top of each lit vault, its halo flickering (4.3s). */
export function vaultLamps(cut: CutGeometry, index: number): readonly Shape[] {
    const lit = vaultsOf(cut, index).slice(0, cut.frame.lamp.vaults);
    return lit.flatMap((vault) => lamp(cut, vault));
}
