import messages from 'virtual:lang';

type Replacements = Record<string, string | number>;

function lookup(key: string): string | undefined {
    let node: unknown = messages;

    for (const part of key.split('.')) {
        if (node === null || typeof node !== 'object') {
            return undefined;
        }

        node = (node as Record<string, unknown>)[part];
    }

    return typeof node === 'string' ? node : undefined;
}

// Laravel's :name, :Name and :NAME placeholders.
function replace(text: string, replacements: Replacements): string {
    return Object.entries(replacements).reduce((result, [name, raw]) => {
        const value = String(raw);

        return result
            .replaceAll(`:${name.toUpperCase()}`, value.toUpperCase())
            .replaceAll(
                `:${name.charAt(0).toUpperCase()}${name.slice(1)}`,
                value.charAt(0).toUpperCase() + value.slice(1),
            )
            .replaceAll(`:${name}`, value);
    }, text);
}

// A missing key shows the key, as Laravel does.
export function trans(key: string, replacements: Replacements = {}): string {
    return replace(lookup(key) ?? key, replacements);
}

// Laravel's choice syntax: "{0} none|{1} one|[2,*] :count", or plain "one|many".
export function transChoice(
    key: string,
    count: number,
    replacements: Replacements = {},
): string {
    const parts = (lookup(key) ?? key).split('|');
    const exact = parts
        .map((part) =>
            part.match(/^\s*(\{(\d+)\}|\[(\d+),(\d+|\*)\])\s*(.*)$/s),
        )
        .find((m) =>
            m?.[2] !== undefined
                ? Number(m[2]) === count
                : m !== null &&
                  m !== undefined &&
                  count >= Number(m[3]) &&
                  (m[4] === '*' || count <= Number(m[4])),
        );
    const text = exact
        ? exact[5]
        : (parts[parts.length > 1 && count !== 1 ? 1 : 0] ?? key).trim();

    return replace(text, { count, ...replacements });
}
