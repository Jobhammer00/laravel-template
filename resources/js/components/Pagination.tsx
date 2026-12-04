import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import type { Paginated } from '@/types';

const number = new Intl.NumberFormat('nl-NL');

function PageButton({ href, label }: { href: string | null; label: string }) {
    return href ? (
        <Button variant="outline" size="xs" asChild>
            <Link href={href}>{label}</Link>
        </Button>
    ) : (
        <Button variant="outline" size="xs" disabled>
            {label}
        </Button>
    );
}

export default function Pagination({
    paginator,
}: {
    paginator: Paginated<unknown>;
}) {
    if (paginator.total === 0) {
        return null;
    }

    return (
        <nav
            className="flex items-center justify-between gap-2.5 text-[12.5px] text-muted-foreground"
            aria-label="Paginering"
        >
            <span className="tabular-nums">
                {number.format(paginator.from ?? 0)}–
                {number.format(paginator.to ?? 0)} van{' '}
                {number.format(paginator.total)}
            </span>
            <div className="flex items-center gap-2">
                <PageButton href={paginator.prev_page_url} label="‹ Vorige" />
                <span className="tabular-nums">
                    Pagina {paginator.current_page} / {paginator.last_page}
                </span>
                <PageButton href={paginator.next_page_url} label="Volgende ›" />
            </div>
        </nav>
    );
}
