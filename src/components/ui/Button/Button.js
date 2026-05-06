import { jsx as _jsx } from "react/jsx-runtime";
const VARIANT_CLASSES = {
    primary: 'bg-primary text-on-primary hover:bg-primary-active disabled:bg-primary-disabled disabled:text-muted',
    secondary: 'bg-surface-card text-on-dark hover:bg-surface-elevated',
    text: 'bg-transparent text-on-dark hover:underline',
    icon: 'bg-surface-card text-on-dark hover:bg-surface-elevated rounded-pill aspect-square',
};
const SIZE_CLASSES = {
    sm: 'h-8 px-md text-button',
    md: 'h-10 px-lg text-button',
};
const BASE_CLASSES = 'inline-flex items-center justify-center gap-xs rounded-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed';
function buildClassName(variant, size, extra) {
    return [BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], extra ?? '']
        .filter(Boolean)
        .join(' ');
}
export function Button(props) {
    const variant = props.variant ?? 'primary';
    const size = props.size ?? 'md';
    const className = buildClassName(variant, size, props.className);
    if (props.asLink) {
        const { children, href, download, target, rel } = props;
        return (_jsx("a", { className: className, href: href, download: download, target: target, rel: rel, children: children }));
    }
    const { children, variant: _variant, size: _size, className: _className, asLink: _asLink, href: _href, ...rest } = props;
    return (_jsx("button", { className: className, ...rest, children: children }));
}
