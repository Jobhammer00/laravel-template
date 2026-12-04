import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TextLink from '@/components/TextLink';
import { login } from '@/routes';

describe('TextLink', () => {
    it('links its text to the given route', () => {
        const { container } = render(
            <TextLink href={login()}>inloggen</TextLink>,
        );

        expect(container.querySelector('a')?.getAttribute('href')).toBe(
            '/login',
        );
        expect(container.textContent).toBe('inloggen');
    });
});
