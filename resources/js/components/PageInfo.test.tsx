import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import PageInfo from '@/components/PageInfo';

describe('PageInfo', () => {
    it('shows the explanation after clicking the labelled info button', async () => {
        const { container } = render(
            <PageInfo label="Uitleg over acties">
                <p>Een actie geeft korting.</p>
            </PageInfo>,
        );
        const button = container.querySelector('button')!;

        expect(button.getAttribute('aria-label')).toBe('Uitleg over acties');
        expect(document.body.textContent).not.toContain('korting');

        await userEvent.click(button);

        expect(document.body.textContent).toContain('Een actie geeft korting.');
    });
});
