import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PageActions from '@/components/PageActions';

describe('PageActions', () => {
    it('renders its children in the page actions slot of the header', () => {
        render(
            <>
                <div id="page-actions" />
                <PageActions>
                    <button>Opslaan</button>
                </PageActions>
            </>,
        );

        expect(
            document.querySelector('#page-actions button')?.textContent,
        ).toBe('Opslaan');
    });
});
