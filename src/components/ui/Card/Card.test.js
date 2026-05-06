import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';
describe('Card', () => {
    it('should render dark variant by default', () => {
        render(_jsx(Card, { "data-testid": "card", children: "content" }));
        expect(screen.getByTestId('card').className).toMatch(/bg-surface-card/);
    });
    it('should render yellow variant with on-yellow text', () => {
        render(_jsx(Card, { variant: "yellow", "data-testid": "card", children: "content" }));
        const card = screen.getByTestId('card');
        expect(card.className).toMatch(/bg-primary/);
        expect(card.className).toMatch(/text-on-yellow/);
    });
    it('should render code-window variant with mono font', () => {
        render(_jsx(Card, { variant: "code-window", "data-testid": "card", children: "code" }));
        expect(screen.getByTestId('card').className).toMatch(/font-mono/);
    });
    it('should default to xl padding', () => {
        render(_jsx(Card, { "data-testid": "card", children: "content" }));
        expect(screen.getByTestId('card').className).toMatch(/p-xl/);
    });
});
