import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
describe('App', () => {
    it('should render every primary section landmark', () => {
        render(_jsx(App, {}));
        expect(screen.getByRole('navigation')).toBeInTheDocument();
        expect(screen.getByRole('main')).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });
    it('should expose anchor sections expected by the nav', () => {
        render(_jsx(App, {}));
        for (const id of ['hero', 'experience', 'projects', 'skills', 'stats', 'contact']) {
            expect(document.getElementById(id)).not.toBeNull();
        }
    });
});
