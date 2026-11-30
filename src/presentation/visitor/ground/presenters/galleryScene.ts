import { benchGallery } from "#/presentation/visitor/ground/presenters/galleries/benchGallery.ts";
import { boilersGallery } from "#/presentation/visitor/ground/presenters/galleries/boilersGallery.ts";
import { counterGallery } from "#/presentation/visitor/ground/presenters/galleries/counterGallery.ts";
import { endVaults } from "#/presentation/visitor/ground/presenters/galleries/endVaults.ts";
import { firstVaults } from "#/presentation/visitor/ground/presenters/galleries/firstVaults.ts";
import { polesGallery } from "#/presentation/visitor/ground/presenters/galleries/polesGallery.ts";
import { wheelsGallery } from "#/presentation/visitor/ground/presenters/galleries/wheelsGallery.ts";
import type { CutGeometry } from "#/presentation/visitor/ground/presenters/groundGeometry.ts";
import type { Shape } from "#/presentation/visitor/ground/presenters/shapes.ts";

/**
 * Each layer's gallery, top to bottom, drawn once for any geometry: the desktop
 * and the phone call the same drawings with their own numbers. On desktop the
 * first and end vaults add their one object each.
 */
const galleries = [
    counterGallery,
    benchGallery,
    wheelsGallery,
    polesGallery,
    boilersGallery,
] as const;

export function galleryScene(
    index: number,
    cut: CutGeometry,
): readonly Shape[] {
    const draw = galleries[index];
    if (draw === undefined) {
        throw new RangeError(`floor IV has no layer ${index}`);
    }
    return draw(cut);
}

/** Desktop: the first vault's object and the end vault's, for layer `index`. */
export function vaultObjects(index: number): readonly Shape[] {
    return [...(firstVaults[index] ?? []), ...(endVaults[index] ?? [])];
}
