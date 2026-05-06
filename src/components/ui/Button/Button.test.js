import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';
describe('Button', () => {
    it('should render primary variant by default with yellow background classes', () => {
        render(_jsx(Button, { children: "CTA" }));
        const button = screen.getByRole('button', { name: 'CTA' });
        expect(button.className).toMatch(/bg-primary/);
        expect(button.className).toMatch(/text-on-primary/);
    });
    it('should render secondary variant with surface-card background', () => {
        render(_jsx(Button, { variant: "secondary", children: "More" }));
        expect(screen.getByRole('button').className).toMatch(/bg-surface-card/);
    });
    it('should render as anchor when asLink is true', () => {
        render(_jsx(Button, { asLink: true, href: "/resume.pdf", download: true, children: "Resume" }));
        const link = screen.getByRole('link', { name: 'Resume' });
        expect(link).toHaveAttribute('href', '/resume.pdf');
        expect(link).toHaveAttribute('download');
    });
    it('should call onClick when clicked', async () => {
        const handleClick = vi.fn();
        render(_jsx(Button, { onClick: handleClick, children: "Click" }));
        await userEvent.click(screen.getByRole('button', { name: 'Click' }));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
    it('should expose focus-visible ring classes', () => {
        render(_jsx(Button, { children: "Focus" }));
        expect(screen.getByRole('button').className).toMatch(/focus-visible:ring-2/);
    });
});
