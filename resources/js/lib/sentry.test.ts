import * as Sentry from '@sentry/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { initializeSentry } from '@/lib/sentry';

vi.mock('@sentry/react', () => ({ init: vi.fn() }));

function meta(name: string, content: string): void {
    const tag = document.createElement('meta');
    tag.name = name;
    tag.content = content;
    document.head.appendChild(tag);
}

afterEach(() => {
    document.head.innerHTML = '';
    vi.mocked(Sentry.init).mockClear();
});

describe('initializeSentry', () => {
    it('starts Sentry with the DSN, environment and release from the page', () => {
        meta('sentry-dsn', 'https://key@sentry.example/1');
        meta('sentry-environment', 'acceptance');
        meta('sentry-release', 'abc123');

        initializeSentry();

        expect(Sentry.init).toHaveBeenCalledWith({
            dsn: 'https://key@sentry.example/1',
            environment: 'acceptance',
            release: 'abc123',
        });
    });

    it('leaves out an empty environment and release', () => {
        meta('sentry-dsn', 'https://key@sentry.example/1');
        meta('sentry-environment', '');

        initializeSentry();

        expect(Sentry.init).toHaveBeenCalledWith(
            expect.objectContaining({
                environment: undefined,
                release: undefined,
            }),
        );
    });

    it('stays off without a DSN', () => {
        meta('sentry-dsn', '');

        initializeSentry();

        expect(Sentry.init).not.toHaveBeenCalled();
    });
});
