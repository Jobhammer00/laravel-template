import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import PasswordInput from '@/components/PasswordInput';

describe('PasswordInput', () => {
    it('shows and hides the password with the eye button', () => {
        const { container } = render(
            <PasswordInput name="password" id="password" />,
        );
        const input = container.querySelector('input')!;
        const toggle = screen.getByRole('button');

        expect(input.getAttribute('type')).toBe('password');
        expect(input.getAttribute('name')).toBe('password');

        fireEvent.click(toggle);
        expect(input.getAttribute('type')).toBe('text');
        expect(toggle.getAttribute('aria-label')).toBe('Hide password');

        fireEvent.click(toggle);
        expect(input.getAttribute('type')).toBe('password');
    });

    it('can be focused from outside', () => {
        const ref = createRef<HTMLInputElement>();
        const { container } = render(<PasswordInput ref={ref} />);

        ref.current!.focus();

        expect(document.activeElement).toBe(container.querySelector('input'));
    });
});
