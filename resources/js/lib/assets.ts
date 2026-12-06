// B219: the design system's logos, icons and photos by name, which the design-system export of Route14 puts in
// public/images/design. The same asset() as Route14's prototype kit has, reading those files. setAssets overrides
// names with other sources (the story uses a data URI); B242: useAssets (hooks/use-assets.ts) reads it through
// subscribeAssets/getAssets.
let assets: Record<string, string> = {};
const listeners = new Set<() => void>();

export function setAssets(next: Record<string, string>): void {
    assets = next;
    listeners.forEach((listener) => listener());
}

export function asset(name: string): string {
    return assets[name] ?? `/images/design/${encodeURIComponent(name)}`;
}

export function subscribeAssets(listener: () => void): () => void {
    listeners.add(listener);

    return () => listeners.delete(listener);
}

export function getAssets(): Record<string, string> {
    return assets;
}
