import { nl } from 'date-fns/locale';
import { CalendarDays, X } from 'lucide-react';
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

type Props = {
    /** A date as `YYYY-MM-DD`, or empty for no date. */
    value: string;
    onChange: (value: string) => void;
    id?: string;
    placeholder?: string;
};

const pad = (number: number): string => String(number).padStart(2, '0');

/** Local dates on both sides, so a time zone never shifts the day. */
const parse = (value: string): Date | undefined => {
    const [year, month, day] = value.split('-').map(Number);

    return value ? new Date(year, month - 1, day) : undefined;
};

const format = (date: Date): string =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export default function DatePicker({
    value,
    onChange,
    id,
    placeholder,
}: Props) {
    const [open, setOpen] = useState(false);
    const selected = parse(value);

    return (
        <div className="relative">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <button
                        id={id}
                        type="button"
                        className="flex h-9 w-full min-w-0 items-center gap-2 rounded-md border border-input bg-transparent px-3 py-1 text-left text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30"
                    >
                        <CalendarDays className="size-4 text-muted-foreground" />
                        {value ? (
                            <span>{value.split('-').reverse().join('-')}</span>
                        ) : (
                            <span className="text-muted-foreground">
                                {placeholder ?? 'Kies een datum'}
                            </span>
                        )}
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        locale={nl}
                        weekStartsOn={1}
                        fixedWeeks
                        autoFocus
                        selected={selected}
                        defaultMonth={selected}
                        onSelect={(date) => {
                            onChange(date ? format(date) : '');
                            setOpen(false);
                        }}
                    />
                </PopoverContent>
            </Popover>
            {value && (
                <button
                    type="button"
                    className="absolute top-1/2 right-2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground disabled:hidden"
                    aria-label="Datum wissen"
                    onClick={() => onChange('')}
                >
                    <X className="size-3.5" />
                </button>
            )}
        </div>
    );
}
