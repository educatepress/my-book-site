"use client";

import FadeIn from "@/components/common/fade-in";
import { Stethoscope, BookOpenCheck, Clock } from "lucide-react";
import IconBox from "@/components/common/icon-box";

const ITEMS = [
    { Icon: Stethoscope, label: "Author", value: "Board-Certified Fertility Specialist" },
    { Icon: BookOpenCheck, label: "Evidence", value: "Based on PubMed Research" },
    { Icon: Clock, label: "Each Fact", value: "A Few Minutes to Read" },
];

export default function EvidenceBlockEn() {
    return (
        <section className="w-full bg-white py-6 px-4">
            <FadeIn className="max-w-[760px] mx-auto">
                <ul className="grid grid-cols-3 gap-2 sm:gap-6">
                    {ITEMS.map(({ Icon, label, value }) => (
                        <li key={label} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
                            <IconBox icon={Icon} size={40} />
                            <span className="min-w-0">
                                <span className="block text-[0.68rem] sm:text-[0.75rem] text-[var(--color-text-muted)] font-medium">{label}</span>
                                <span className="block text-[0.74rem] sm:text-[0.85rem] font-bold text-[var(--color-text-dark)] leading-snug">{value}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </FadeIn>
        </section>
    );
}
