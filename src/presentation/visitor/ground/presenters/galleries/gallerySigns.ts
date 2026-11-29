import {
    box,
    dot,
    faint,
    path,
    type Shape,
    solid,
} from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * What the baskets of Services take up, one per vault: a sealed paper, a key, a
 * ledger. Drawn around (0, 0).
 */
const seal: readonly Shape[] = [
    solid("M-2 6l-3 8l3.5 -2l2.5 3l1.5 -8"),
    dot([0, 0, 7]),
    dot([0, 0, 4.3], "f"),
];

const key: readonly Shape[] = [
    dot([0, -4, 4.5]),
    dot([0, -4, 1.7], "l"),
    path("M0 .5v13h4M0 9h3"),
];

const ledger: readonly Shape[] = [
    box([-7, -8, 14, 18]),
    path("M-4 -8v18"),
    faint("M-1 -3h6M-1 0h6"),
];

export const basketSigns = [seal, key, ledger] as const;
