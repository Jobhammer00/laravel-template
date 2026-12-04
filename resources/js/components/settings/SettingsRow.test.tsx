import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SettingsRow from '@/components/settings/SettingsRow';

describe('SettingsRow', () => {
    it('shows the title and description next to the setting', () => {
        const { container } = render(
            <SettingsRow title="Thema" description="Kies hoe het eruitziet.">
                <button>Licht</button>
            </SettingsRow>,
        );

        expect(container.textContent).toContain('Thema');
        expect(container.textContent).toContain('Kies hoe het eruitziet.');
        expect(
            container.querySelector('.md\\:col-span-2 button')!.textContent,
        ).toBe('Licht');
    });

    it('leaves out a missing description', () => {
        const { container } = render(<SettingsRow title="Thema" />);

        expect(container.querySelectorAll('span')).toHaveLength(1);
    });
});
