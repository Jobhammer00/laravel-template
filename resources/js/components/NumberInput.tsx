import { useEffect, useRef, useState } from 'react';
import InputError from '@/components/InputError';
import { Input } from '@/components/ui/input';

type Props = {
    /** 0 for a whole number. */
    decimals: number;
    value: number | null | undefined;
    onChange: (value: number | null) => void;
    id?: string;
    placeholder?: string;
};

/** Dutch notation without grouping: 1234,5. */
const show = (value: number | null | undefined, decimals: number): string =>
    value === null || value === undefined
        ? ''
        : new Intl.NumberFormat('nl-NL', {
              maximumFractionDigits: decimals,
              useGrouping: false,
          }).format(value);

const read = (text: string): number | null => {
    const value = Number(text.replace(',', '.'));

    return text === '' || text === '-' || Number.isNaN(value) ? null : value;
};

function insert(input: HTMLInputElement, text: string): void {
    // A native insert keeps undo.
    if (document.execCommand?.('insertText', false, text)) {
        return;
    }

    input.setRangeText(
        text,
        input.selectionStart ?? input.value.length,
        input.selectionEnd ?? input.value.length,
        'end',
    );
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

export default function NumberInput({
    decimals,
    value,
    onChange,
    id,
    placeholder,
}: Props) {
    const [text, setText] = useState(() => show(value, decimals));
    const [refused, setRefused] = useState<string>();
    const wrapper = useRef<HTMLDivElement>(null);

    // A new value from outside replaces the text, but not one the user is typing.
    useEffect(() => {
        setText((current) =>
            read(current) === (value ?? null) ? current : show(value, decimals),
        );
    }, [value, decimals]);

    useEffect(() => setRefused(undefined), [decimals]);

    /**
     * nl-NL writes a dot as a thousands separator, so 2.5 could silently become 25.
     * Grouping is off, so a dot can only mean the decimal comma. A native capture
     * listener, because React's onBeforeInput is not the native beforeinput event.
     */
    useEffect(() => {
        const element = wrapper.current;

        if (!element) {
            return;
        }

        function beforeInput(event: InputEvent): void {
            const data = event.data;
            const input = event.target as HTMLInputElement;

            // The message stays until the user corrects the value, else 12,5 still ends up as 125 unnoticed.
            if (
                event.inputType.startsWith('delete') ||
                input.selectionStart !== input.selectionEnd
            ) {
                setRefused(undefined);
            }

            if (!data) {
                return;
            }

            if (/[^\d.,-]/.test(data)) {
                event.preventDefault();

                return;
            }

            if (!/[.,]/.test(data)) {
                return;
            }

            if (decimals === 0) {
                event.preventDefault();
                event.stopPropagation();
                setRefused('Een geheel getal heeft geen decimalen.');

                return;
            }

            if (!data.includes('.')) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();
            insert(input, data.replaceAll('.', ','));
        }

        element.addEventListener('beforeinput', beforeInput, true);

        return () =>
            element.removeEventListener('beforeinput', beforeInput, true);
    }, [decimals]);

    return (
        <div ref={wrapper} className="grid gap-2">
            <Input
                id={id}
                inputMode={decimals === 0 ? 'numeric' : 'decimal'}
                placeholder={placeholder}
                value={text}
                onChange={(event) => {
                    setText(event.target.value);
                    onChange(read(event.target.value));
                }}
                onBlur={() => {
                    const rounded = read(show(read(text), decimals));
                    setText(show(rounded, decimals));
                    onChange(rounded);
                }}
            />
            <InputError message={refused} />
        </div>
    );
}
