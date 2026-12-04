import { Head, Link, usePage } from '@inertiajs/react';
import { Construction, FileQuestion, ServerCrash, ShieldX } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import EmptyState from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/AppLayout';
import { dashboard } from '@/routes';

type Status = 403 | 404 | 500 | 503;

const contents = {
    403: {
        icon: ShieldX,
        title: 'Geen toegang',
        text: 'Je account heeft geen recht op deze pagina. Vraag een beheerder om het recht toe te kennen bij Gebruikers.',
    },
    404: {
        icon: FileQuestion,
        title: 'Pagina niet gevonden',
        text: 'Deze pagina bestaat niet (meer). Controleer de link, of ga terug.',
    },
    500: {
        icon: ServerCrash,
        title: 'Er ging iets mis',
        text: 'Er is een fout opgetreden. Probeer het opnieuw; blijft het gebeuren, meld het dan.',
    },
    503: {
        icon: Construction,
        title: 'Even onderhoud',
        text: 'De beheeromgeving wordt bijgewerkt. Probeer het over een paar minuten opnieuw.',
    },
};

function back(): void {
    window.history.back();
}

export default function ErrorPage({ status }: { status: Status }) {
    // A 404 before the session middleware ran has no user: then no app shell.
    const user = usePage().props.auth?.user ?? null;
    const content = contents[status];

    if (user) {
        return (
            <AppLayout breadcrumbs={[]}>
                <Head title={content.title} />
                <div className="px-4 pt-2 pb-8 md:px-7">
                    <h1 className="sr-only">{content.title}</h1>
                    <EmptyState
                        icon={content.icon}
                        actions={
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={back}
                                >
                                    ← Terug
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href={dashboard()}>
                                        Naar dashboard
                                    </Link>
                                </Button>
                            </div>
                        }
                    >
                        <b className="block text-foreground">{content.title}</b>
                        {content.text}
                        {status === 403 && (
                            <span className="mt-1 block">
                                Ingelogd als{' '}
                                <b className="text-foreground">{user.email}</b>.
                            </span>
                        )}
                    </EmptyState>
                </div>
            </AppLayout>
        );
    }

    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6">
            <Head title={content.title} />
            <div className="flex items-center gap-2">
                <AppLogo />
            </div>
            <h1 className="sr-only">{content.title}</h1>
            <div className="w-full max-w-md">
                <EmptyState
                    icon={content.icon}
                    actions={
                        <Button variant="outline" size="sm" onClick={back}>
                            ← Terug
                        </Button>
                    }
                >
                    <b className="block text-foreground">{content.title}</b>
                    {content.text}
                </EmptyState>
            </div>
        </div>
    );
}
