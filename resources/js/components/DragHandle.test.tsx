import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DragHandle from '@/components/DragHandle';

describe('DragHandle', () => {
    it('starts a drag on press and moves one place with the arrow keys', () => {
        const onStart = vi.fn();
        const onMove = vi.fn();
        render(
            <DragHandle
                grip="step-3"
                label="Stap 3"
                onStart={onStart}
                onMove={onMove}
            />,
        );
        const button = screen.getByRole('button');

        fireEvent.pointerDown(button);
        fireEvent.keyDown(button, { key: 'ArrowUp' });
        fireEvent.keyDown(button, { key: 'ArrowDown' });

        expect(onStart).toHaveBeenCalledOnce();
        expect(onMove.mock.calls).toEqual([[-1], [1]]);
        expect(button.getAttribute('data-grip')).toBe('step-3');
        expect(button.getAttribute('aria-label')).toBe(
            'Stap 3 verplaatsen, pijltjes omhoog of omlaag',
        );
    });
});
