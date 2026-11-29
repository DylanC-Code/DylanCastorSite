/**
 * What is ongoing in floor IV's drawings runs only while it is in view: a
 * drawing out of view is marked asleep, and its loops pause (groundRooms.css).
 * Reduced motion stops them altogether, in CSS.
 */
export function initGroundLoops(root: HTMLElement): void {
    const watching = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
            target.classList.toggle("is-asleep", !isIntersecting);
        }
    });
    for (const drawing of root.querySelectorAll(".ground-art")) {
        watching.observe(drawing);
    }
}
