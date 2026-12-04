type Props = {
    name: string;
    title: string;
    hint: string;
    checked: boolean;
    onSelect?: () => void;
};

export default function ChoiceCard({
    name,
    title,
    hint,
    checked,
    onSelect,
}: Props) {
    return (
        <label className="group flex cursor-pointer flex-col items-start gap-0.5 rounded-lg border bg-card px-3 py-2.5 transition-colors hover:border-primary/60 has-checked:border-primary has-checked:bg-primary-selected has-focus-visible:ring-2 has-focus-visible:ring-ring">
            <input
                type="radio"
                name={name}
                className="sr-only"
                checked={checked}
                onChange={() => onSelect?.()}
            />
            <span className="text-[13px] font-bold group-has-checked:text-primary-selected-foreground">
                {title}
            </span>
            <span className="text-[11.5px] text-muted-foreground group-has-checked:text-primary-selected-foreground">
                {hint}
            </span>
        </label>
    );
}
