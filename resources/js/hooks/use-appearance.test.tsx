import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { initializeTheme, useAppearance } from '@/hooks/use-appearance';

const system = vi.hoisted(() => ({
    dark: false,
    listeners: [] as (() => void)[],
}));

const stored = new Map<string, string>();
const localStorage = {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
    removeItem: (key: string) => stored.delete(key),
};

beforeEach(() => {
    vi.stubGlobal('localStorage', localStorage);
    vi.stubGlobal('matchMedia', () => ({
        get matches() {
            return system.dark;
        },
        addEventListener: (_event: string, listener: () => void) =>
            system.listeners.push(listener),
    }));
});

afterEach(() => {
    vi.unstubAllGlobals();
    stored.clear();
    document.cookie = 'appearance=;max-age=0;path=/';
    document.documentElement.classList.remove('dark');
    system.dark = false;
    system.listeners = [];
});

const isDark = (): boolean =>
    document.documentElement.classList.contains('dark');

describe('initializeTheme', () => {
    it('applies the saved theme', () => {
        localStorage.setItem('appearance', 'dark');
        initializeTheme();

        expect(isDark()).toBe(true);
    });

    it('saves and follows the system theme when none is saved', () => {
        system.dark = true;
        initializeTheme();

        expect(localStorage.getItem('appearance')).toBe('system');
        expect(isDark()).toBe(true);

        system.dark = false;
        system.listeners.forEach((listener) => listener());

        expect(isDark()).toBe(false);
    });
});

describe('useAppearance', () => {
    it('starts from the saved appearance', () => {
        localStorage.setItem('appearance', 'dark');
        initializeTheme();

        expect(
            renderHook(() => useAppearance()).result.current.appearance,
        ).toBe('dark');
    });

    it('stores a new appearance on the device and applies it', () => {
        const { result } = renderHook(() => useAppearance());

        act(() => result.current.updateAppearance('dark'));

        expect(result.current.appearance).toBe('dark');
        expect(result.current.resolvedAppearance).toBe('dark');
        expect(localStorage.getItem('appearance')).toBe('dark');
        expect(document.cookie).toContain('appearance=dark');
        expect(isDark()).toBe(true);
    });

    it('applies a chosen theme regardless of the system', () => {
        system.dark = true;
        const { result } = renderHook(() => useAppearance());

        act(() => result.current.updateAppearance('light'));

        expect(isDark()).toBe(false);
    });

    it('resolves the system appearance to what the system prefers', () => {
        const { result } = renderHook(() => useAppearance());
        system.dark = true;

        act(() => result.current.updateAppearance('system'));

        expect(result.current.resolvedAppearance).toBe('dark');
        expect(isDark()).toBe(true);
    });
});
