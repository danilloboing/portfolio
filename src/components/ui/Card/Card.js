import { jsx as _jsx } from "react/jsx-runtime";
const VARIANT_CLASSES = {
    dark: 'bg-surface-card text-on-dark border border-hairline',
    yellow: 'bg-primary text-on-yellow',
    elevated: 'bg-surface-elevated text-on-dark border border-hairline-strong',
    'code-window': 'bg-surface-card text-on-dark border border-hairline font-mono text-code',
};
const PADDING_CLASSES = {
    lg: 'p-lg',
    xl: 'p-xl',
};
export function Card({ variant = 'dark', padding = 'xl', children, className, ...rest }) {
    const composed = [
        'rounded-lg',
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');
    return (_jsx("div", { className: composed, ...rest, children: children }));
}
