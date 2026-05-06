import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const EMPHASIS_CLASSES = {
    yellow: 'text-primary',
    white: 'text-ink',
};
export function StatCallout({ value, label, emphasis = 'yellow' }) {
    return (_jsxs("div", { className: "flex flex-col gap-xs", children: [_jsx("span", { className: `text-stat ${EMPHASIS_CLASSES[emphasis]}`, children: value }), _jsx("span", { className: "text-caption-uppercase text-muted", children: label })] }));
}
