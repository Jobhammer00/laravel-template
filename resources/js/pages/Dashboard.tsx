import { Head } from '@inertiajs/react';
import EmptyState from '@/components/EmptyState';
import PageHeader from '@/components/PageHeader';

export default function Dashboard() {
    return (
        <div className="flex flex-col gap-[18px] px-4 pt-2 pb-8 md:px-7 md:pt-7">
            <Head title="Dashboard" />
            <PageHeader title="Dashboard" />
            <EmptyState>Nog niets te zien.</EmptyState>
        </div>
    );
}

Dashboard.layout = { breadcrumbs: [] };
