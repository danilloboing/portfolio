import { jsx as _jsx } from "react/jsx-runtime";
const VARIANT_CLASSES = {
    dark: 'bg-surface-card text-on-dark',
    yellow: 'bg-primary text-on-primary',
};
export function Badge({ variant = 'dark', uppercase = false, children, className, }) {
    const typography = uppercase ? 'text-caption-uppercase uppercase' : 'text-caption';
    const composed = [
        'inline-flex items-center rounded-pill px-sm py-xxs',
        VARIANT_CLASSES[variant],
        typography,
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');
    return _jsx("span", { className: composed, children: children });
}
