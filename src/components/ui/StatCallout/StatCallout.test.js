import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatCallout } from './StatCallout';
describe('StatCallout', () => {
    it('should render the value with stat typography in yellow by default', () => {
        render(_jsx(StatCallout, { value: "500+", label: "Trucks" }));
        const value = screen.getByText('500+');
        expect(value.className).toMatch(/text-stat/);
        expect(value.className).toMatch(/text-primary/);
    });
    it('should render the label in caption-uppercase muted text', () => {
        render(_jsx(StatCallout, { value: "500+", label: "Trucks" }));
        const label = screen.getByText('Trucks');
        expect(label.className).toMatch(/text-caption-uppercase/);
        expect(label.className).toMatch(/text-muted/);
    });
    it('should switch emphasis to white text when requested', () => {
        render(_jsx(StatCallout, { value: "500+", label: "Trucks", emphasis: "white" }));
        expect(screen.getByText('500+').className).toMatch(/text-ink/);
    });
});
