import { ChevronsUpDown, Pipette } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

type Props = {
    label: string;
    /** A colour as `#RRGGBB`. */
    value: string;
    onChange: (value: string) => void;
};

type Rgb = { r: number; g: number; b: number };

const channels = ['r', 'g', 'b'] as const;

/** `#RGB` or `#RRGGBB`, with or without `#`, as `#RRGGBB`; null otherwise. */
export function toHex(value: string): string | null {
    const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());

    if (!match) {
        return null;
    }

    const digits =
        match[1].length === 3
            ? [...match[1]].map((digit) => digit + digit).join('')
            : match[1];

    return `#${digits.toUpperCase()}`;
}

const toRgb = (hex: string): Rgb => ({
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
});

const fromRgb = ({ r, g, b }: Rgb): string =>
    `#${[r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')}`.toUpperCase();

// Chromium only; elsewhere the button is left out.
type EyeDropperApi = { open: () => Promise<{ sRGBHex: string }> };
const EyeDropper = (
    globalThis as unknown as { EyeDropper?: new () => EyeDropperApi }
).EyeDropper;

export function ColorPicker({ label, value, onChange }: Props) {
    // The last valid colour: an invalid value from outside leaves the fields as they were.
    const [color, setColor] = useState(() => toHex(value) ?? '#000000');
    const [hexText, setHexText] = useState(color);
    // As Chrome's own picker, but on HEX first (DP1-14); the arrows switch to RGB.
    const [mode, setMode] = useState<'hex' | 'rgb'>('hex');

    useEffect(() => {
        const hex = toHex(value);

        if (hex) {
            setColor(hex);
            setHexText(hex);
        }
    }, [value]);

    const pick = (hex: string): void => {
        const next = toHex(hex);

        if (next) {
            setColor(next);
            setHexText(next);
            onChange(next);
        }
    };

    const rgb = toRgb(color);

    const setChannel = (channel: (typeof channels)[number], input: string) => {
        const number = Number(input);

        if (
            input === '' ||
            !Number.isInteger(number) ||
            number < 0 ||
            number > 255
        ) {
            return;
        }

        pick(fromRgb({ ...rgb, [channel]: number }));
    };

    const sample = async () => {
        try {
            pick((await new EyeDropper!().open()).sRGBHex);
        } catch {
            // Cancelled with Escape: keep the colour as it was.
        }
    };

    return (
        <Popover>
            <PopoverTrigger
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border bg-card"
                aria-label={`${label}: ${value}`}
                title={value}
            >
                <span
                    className="size-6 rounded-sm border"
                    style={{ backgroundColor: value }}
                />
            </PopoverTrigger>
            <PopoverContent className="flex w-64 flex-col gap-3 p-0" align="end">
                {/* Saturation area above the hue slider; react-colorful keeps the hue on grey. */}
                <HexColorPicker
                    color={color}
                    onChange={pick}
                    className="h-48! w-full! gap-3 [&>div:first-child]:rounded-t-md [&>div:first-child]:rounded-b-none [&>div:last-child]:mx-3 [&>div:last-child]:h-3! [&>div:last-child]:rounded-full"
                />

                <div className="flex items-center gap-3 px-3">
                    {EyeDropper && (
                        <button
                            type="button"
                            className="shrink-0 cursor-pointer text-foreground hover:text-primary"
                            aria-label="Kleur van het scherm oppikken"
                            onClick={sample}
                        >
                            <Pipette className="size-4" />
                        </button>
                    )}
                    <span
                        className="size-7 shrink-0 rounded-full border"
                        style={{ backgroundColor: color }}
                    />
                </div>

                <div className="flex items-start gap-1.5 px-3 pb-3">
                    {mode === 'hex' ? (
                        <div className="flex-1 text-center">
                            <input
                                className="h-8 w-full rounded-md border bg-transparent px-2 text-center font-mono text-sm uppercase"
                                aria-label={`HEX-code van ${label}`}
                                value={hexText}
                                onChange={(event) =>
                                    setHexText(event.target.value)
                                }
                                onBlur={() =>
                                    toHex(hexText)
                                        ? pick(hexText)
                                        : setHexText(color)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        event.currentTarget.blur();
                                    }
                                }}
                            />
                            <span className="mt-1 block text-xs text-muted-foreground">
                                HEX
                            </span>
                        </div>
                    ) : (
                        channels.map((channel) => (
                            <label key={channel} className="flex-1 text-center">
                                <input
                                    type="number"
                                    min="0"
                                    max="255"
                                    className="h-8 w-full rounded-md border bg-transparent px-1 text-center text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                                    key={`${channel}-${rgb[channel]}`}
                                    defaultValue={rgb[channel]}
                                    aria-label={`${channel.toUpperCase()} van ${label}`}
                                    onBlur={(event) =>
                                        setChannel(channel, event.target.value)
                                    }
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter') {
                                            setChannel(
                                                channel,
                                                event.currentTarget.value,
                                            );
                                        }
                                    }}
                                />
                                <span className="mt-1 block text-xs text-muted-foreground">
                                    {channel.toUpperCase()}
                                </span>
                            </label>
                        ))
                    )}
                    <button
                        type="button"
                        className="flex h-8 w-5 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                        aria-label={
                            mode === 'hex' ? 'Toon als RGB' : 'Toon als HEX'
                        }
                        onClick={() => setMode(mode === 'hex' ? 'rgb' : 'hex')}
                    >
                        <ChevronsUpDown className="size-3.5" />
                    </button>
                </div>
            </PopoverContent>
        </Popover>
    );
}
