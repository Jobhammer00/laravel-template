import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { initializeTheme } from '@/hooks/use-appearance';
import Appearance from '@/pages/settings/Appearance';

vi.mock('@inertiajs/react', async (original) => ({
    ...(await original<Record<string, unknown>>()),
    Head: () => null,
}));

const stored = new Map<string, string>();

beforeEach(() => {
    vi.stubGlobal('localStorage', {
        getItem: (key: string) => stored.get(key) ?? null,
        setItem: (key: string, value: string) => stored.set(key, value),
    });
    vi.stubGlobal('matchMedia', () => ({
        matches: false,
        addEventListener: vi.fn(),
    }));
});

afterEach(() => {
    stored.clear();
    vi.unstubAllGlobals();
    document.documentElement.classList.remove('dark');
});

const checked = (): string =>
    document.querySelector('[role=radio][aria-checked=true]')!.textContent!;

describe('settings Appearance', () => {
    it('marks the theme saved on this device', () => {
        stored.set('appearance', 'dark');
        initializeTheme();
        render(<Appearance />);

        expect(checked()).toBe('Donker');
    });

    it('switches to the chosen theme and remembers it', () => {
        render(<Appearance />);
        const [light, dark] = screen.getAllByRole('radio');

        fireEvent.click(light);
        expect(checked()).toBe('Licht');
        expect(document.documentElement.classList.contains('dark')).toBe(false);

        fireEvent.click(dark);

        expect(checked()).toBe('Donker');
        expect(stored.get('appearance')).toBe('dark');
        expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
});
