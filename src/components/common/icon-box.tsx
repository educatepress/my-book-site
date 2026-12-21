import type { LucideIcon } from "lucide-react";

// Icons follow one rule set (borrowed from the CLINIC La bebe site):
// a square frame, a 1px line, one colour, and emphasis only by a pale fill.
// Use them as signs that carry meaning, not as decoration.
export default function IconBox({
    icon: Icon,
    size = 40,
    accent = false,
    className = "",
}: {
    icon: LucideIcon;
    size?: number;
    accent?: boolean;
    className?: string;
}) {
    return (
        <span
            className={`shrink-0 inline-flex items-center justify-center border border-[var(--color-text-dark)]/70 text-[var(--color-text-dark)] ${accent ? "bg-[var(--color-sage-pale)]" : "bg-white"} ${className}`}
            style={{ width: size, height: size }}
            aria-hidden="true"
        >
            <Icon size={Math.round(size * 0.48)} strokeWidth={1.25} />
        </span>
    );
}
