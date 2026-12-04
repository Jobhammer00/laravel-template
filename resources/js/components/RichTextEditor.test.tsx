import { act, fireEvent, render, screen } from '@testing-library/react';
import type { Editor } from '@tiptap/react';
import { describe, expect, it, vi } from 'vitest';
import RichTextEditor from '@/components/RichTextEditor';

type EditorElement = HTMLElement & { editor: Editor };

function editor(value: string | null) {
    const onChange = vi.fn();
    const view = render(
        <RichTextEditor
            id="intro"
            label="Introductie"
            value={value}
            onChange={onChange}
        />,
    );
    const rerender = (next: string | null) =>
        view.rerender(
            <RichTextEditor
                id="intro"
                label="Introductie"
                value={next}
                onChange={onChange}
            />,
        );

    return { onChange, rerender };
}

const content = () => document.getElementById('intro')!;
// Tiptap puts the editor on its own element.
const instance = () =>
    (content().closest('.tiptap, [contenteditable]') as EditorElement).editor;
const last = (onChange: ReturnType<typeof vi.fn>) =>
    onChange.mock.calls.at(-1)?.[0];
const tool = (label: string) => screen.getByLabelText(label);
const click = (label: string) => act(() => fireEvent.click(tool(label)));

describe('RichTextEditor', () => {
    it('shows the given text in a labelled editor', () => {
        editor('<p>Hallo</p>');

        expect(content().getAttribute('aria-label')).toBe('Introductie');
        expect(content().innerHTML).toContain('<p>Hallo</p>');
        expect(screen.getByRole('toolbar').getAttribute('aria-label')).toBe(
            'Opmaak van Introductie',
        );
    });

    it('turns the text into a list or heading with the toolbar and passes the html on', () => {
        const { onChange } = editor('<p>Hallo</p>');

        click('Lijst');

        expect(last(onChange)).toContain('<ul><li><p>Hallo</p></li></ul>');
        expect(tool('Lijst').getAttribute('aria-pressed')).toBe('true');

        click('Genummerde lijst');

        expect(last(onChange)).toContain('<ol><li><p>Hallo</p></li></ol>');

        click('Genummerde lijst');
        click('Kop');

        expect(last(onChange)).toContain('<h3>Hallo</h3>');
    });

    it('makes the selected text bold and italic', () => {
        const { onChange } = editor('<p>Hallo</p>');
        act(() => {
            instance().commands.selectAll();
        });

        click('Vet');
        click('Cursief');

        expect(last(onChange)).toBe('<p><strong><em>Hallo</em></strong></p>');
        expect(tool('Vet').getAttribute('aria-pressed')).toBe('true');
    });

    it('passes null on when all text is removed, so clearing is no change', () => {
        const { onChange } = editor('<p>Hallo</p>');

        act(() => {
            instance().chain().selectAll().deleteSelection().run();
        });

        expect(last(onChange)).toBeNull();
    });

    it('replaces the text when a new value comes from outside', () => {
        const { onChange, rerender } = editor('<p>Eerste</p>');

        act(() => rerender('<p>Tweede</p>'));

        expect(content().innerHTML).toContain('Tweede');
        expect(onChange).not.toHaveBeenCalled();

        act(() => rerender(null));

        expect(content().textContent).toBe('');
    });
});
