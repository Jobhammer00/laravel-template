import { router } from '@inertiajs/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VerifyEmail from '@/pages/auth/VerifyEmail';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

afterEach(() => {
    vi.restoreAllMocks();
});

describe('VerifyEmail', () => {
    it('sends the verification mail again', () => {
        const visit = vi.spyOn(router, 'visit').mockImplementation(() => {});
        const { container } = render(<VerifyEmail />);

        fireEvent.submit(container.querySelector('form')!);

        expect(visit).toHaveBeenCalledWith(
            '/email/verification-notification',
            expect.objectContaining({ method: 'post' }),
        );
        expect(container.textContent).not.toContain('nieuwe bevestigingslink');
    });

    it('confirms a new link was sent and offers logging out', () => {
        const { container } = render(
            <VerifyEmail status="verification-link-sent" />,
        );

        expect(container.textContent).toContain(
            'Er is een nieuwe bevestigingslink naar je e-mailadres gestuurd.',
        );
        expect(screen.getByRole('button', { name: 'Uitloggen' })).toBeTruthy();
    });
});
