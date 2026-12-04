import { cn } from '@/lib/utils';

type Props = {
    facts: { label: string; value: string; mono?: boolean }[];
};

// A row of facts under a detail: plan, project, waiting time, cost.
export default function FactGrid({ facts }: Props) {
    return (
        <dl className="bg-line m-0 grid grid-cols-2 gap-px overflow-hidden rounded-xl sm:grid-cols-4">
            {facts.map((fact) => (
                <div key={fact.label} className="bg-subtle min-w-0 px-3 py-2.5">
                    <dt className="mb-0.5 text-xs text-muted-foreground">
                        {fact.label}
                    </dt>
                    <dd
                        className={cn(
                            'm-0 truncate text-[13.5px] font-medium',
                            fact.mono && 'font-mono',
                        )}
                    >
                        {fact.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
