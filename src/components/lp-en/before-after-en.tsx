"use client";

import FadeIn from "@/components/common/fade-in";
import { motion } from "framer-motion";
import { trackCtaClick } from "@/lib/track-cta";
import { X, Check } from "lucide-react";

export default function BeforeAfterEn() {
    const cards = [
        {
            before: 'I thought "pregnancy will just happen someday."',
            after: "I learned there's a biological window for pregnancy, helping me plan the best timing for us.",
        },
        {
            before: "I felt vaguely anxious about my fertility future.",
            after: "By understanding my body's current state and the facts, I can now create a concrete life plan.",
        },
        {
            before: "I didn't know what to believe among all the online information.",
            after: "I'm efficiently learning the 24 essential points carefully curated by a fertility specialist.",
        },
        {
            before: "I tended to just \"wait and see\" without acting.",
            after: "I now know exactly when to see a doctor and what to discuss with my partner today.",
        },
    ];

    return (
        <section className="bg-[var(--color-cream)] pt-14 md:pt-[8rem] pb-0 font-en">
            <div className="max-w-[800px] mx-auto px-5 md:px-6 mb-12 md:mb-[var(--spacing-3xl)]">
                <div className="flex flex-col gap-4 md:gap-6 w-full">
                    {cards.map((card, idx) => (
                        <FadeIn key={idx} delay={idx * 0.1}>
                            <div className="flex flex-col w-full rounded-[24px] overflow-hidden drop-shadow-sm border border-black/5 bg-white">
                                {/* Before Row */}
                                <div
                                    className="bg-[var(--color-surface)] px-4 py-3 md:p-6 flex items-start gap-3 w-full"
                                    aria-label={`Before: ${card.before}`}
                                >
                                    <span className="shrink-0 mt-[2px] w-6 h-6 border border-black/25 text-[var(--color-text-muted)] flex items-center justify-center" title="Before">
                                        <X size={13} strokeWidth={1.5} aria-hidden="true" />
                                    </span>
                                    <p className="text-[0.88rem] md:text-[0.95rem] text-[var(--color-text-muted)] line-through">
                                        {card.before}
                                    </p>
                                </div>

                                {/* After Row */}
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 + 0.15 }}
                                    className="bg-[var(--color-white)] px-4 py-4 md:p-6 flex items-start gap-3 w-full border-l-4 border-l-[var(--color-blush)]"
                                    aria-label={`After: ${card.after}`}
                                >
                                    <span className="shrink-0 mt-[2px] w-6 h-6 bg-[var(--color-blush-pale)] text-[var(--color-text-dark)] border border-[var(--color-text-dark)]/70 flex items-center justify-center" title="After">
                                        <Check size={13} strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <p className="text-[0.95rem] md:text-[1rem] font-bold text-[var(--color-text-dark)] leading-[1.6]" style={{ textWrap: 'pretty' as any }}>
                                        {card.after}
                                    </p>
                                </motion.div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>

            {/* Intermediate CTA */}
            <div className="w-full bg-[var(--color-blush-pale)] rounded-t-[32px] md:rounded-t-[48px] py-12 md:py-[4rem] px-6 text-center">
                <FadeIn className="max-w-[700px] mx-auto flex flex-col items-center">
                    <h2 className="font-['Zen_Kaku_Gothic_New'] text-[1.2rem] md:text-[1.4rem] font-bold text-[var(--color-text-dark)] leading-snug mb-[var(--spacing-lg)]">
                        Change your &ldquo;I didn&apos;t know&rdquo; <br className="md:hidden" />starting today.
                    </h2>

                    <a
                        href="https://amzn.to/4tRV6qk"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackCtaClick("lp-en", "cta", "before-after")}
                        className="cta-button btn-amazon inline-flex items-center justify-center rounded-full px-8 py-4 w-full sm:w-auto mb-4"
                    >
                        <span className="text-[15px] tracking-wide">
                            Buy on Amazon <span className="arrow ml-1">→</span>
                        </span>
                    </a>

                    {/* <p className="text-[0.8rem] text-[var(--color-text-muted)]">
            Kindle Edition $9.99 ｜ Paperback $19.99
          </p> */}
                </FadeIn>
            </div>
        </section>
    );
}
