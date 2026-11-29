/** An element's data-* value by its dataset key; undefined when it has none. */
export function dataOf(element: Element, key: string): string | undefined {
    return element instanceof HTMLElement || element instanceof SVGElement
        ? element.dataset[key]
        : undefined;
}
