import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nProvider, useI18n } from './I18nContext';
const STORAGE_KEY = 'portfolio.locale';
function Probe() {
    const { locale, t, toggleLocale } = useI18n();
    return (_jsxs("div", { children: [_jsx("span", { "data-testid": "locale", children: locale }), _jsx("span", { "data-testid": "cta", children: t.hero.ctaPrimary }), _jsx("button", { onClick: toggleLocale, children: "toggle" })] }));
}
describe('I18nProvider', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });
    afterEach(() => {
        vi.unstubAllGlobals();
    });
    it('should default to en when navigator language is not pt', () => {
        vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
        render(_jsx(I18nProvider, { children: _jsx(Probe, {}) }));
        expect(screen.getByTestId('locale')).toHaveTextContent('en');
    });
    it('should default to pt when navigator language starts with pt', () => {
        vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
        render(_jsx(I18nProvider, { children: _jsx(Probe, {}) }));
        expect(screen.getByTestId('locale')).toHaveTextContent('pt');
    });
    it('should restore locale from localStorage when valid', () => {
        window.localStorage.setItem(STORAGE_KEY, 'pt');
        render(_jsx(I18nProvider, { children: _jsx(Probe, {}) }));
        expect(screen.getByTestId('locale')).toHaveTextContent('pt');
    });
    it('should toggle locale and persist to localStorage', async () => {
        vi.stubGlobal('navigator', { ...window.navigator, language: 'en-US' });
        render(_jsx(I18nProvider, { children: _jsx(Probe, {}) }));
        expect(screen.getByTestId('locale')).toHaveTextContent('en');
        await userEvent.click(screen.getByText('toggle'));
        expect(screen.getByTestId('locale')).toHaveTextContent('pt');
        expect(window.localStorage.getItem(STORAGE_KEY)).toBe('pt');
    });
    it('should sync html lang attribute with locale', () => {
        vi.stubGlobal('navigator', { ...window.navigator, language: 'pt-BR' });
        render(_jsx(I18nProvider, { children: _jsx(Probe, {}) }));
        expect(document.documentElement.lang).toBe('pt');
    });
    it('should throw when useI18n called outside provider', () => {
        function Outside() {
            useI18n();
            return _jsx("div", {});
        }
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => { });
        expect(() => render(_jsx(Outside, {}))).toThrow(/I18nProvider/);
        consoleError.mockRestore();
    });
});
