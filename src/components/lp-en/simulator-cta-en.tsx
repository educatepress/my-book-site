"use client";

import FadeIn from "@/components/common/fade-in";
import { trackCtaClick } from "@/lib/track-cta";
import { ChartLine } from "lucide-react";
import IconBox from "@/components/common/icon-box";

export default function SimulatorCtaEn() {
    return (
        <section className="py-14 md:py-20 px-5 md:px-6 bg-gradient-to-b from-white to-[var(--color-gold-pale)]">
            <div className="max-w-[800px] mx-auto text-center">
                <FadeIn>
                    <div className="bg-white rounded-2xl p-7 md:p-12 shadow-lg border border-black/5 relative overflow-hidden">
                        {/* Decorative circle */}
                        
                        <div className="relative z-10">
                            <IconBox icon={ChartLine} size={56} accent className="mx-auto mb-4" />
                            <div className="text-[0.7rem] font-bold tracking-widest uppercase text-[var(--color-sage)] mb-2">
                                Free interactive tool
                            </div>

                            <h3 className="font-['Zen_Kaku_Gothic_New'] text-[1.5rem] md:text-[2rem] font-bold text-[var(--color-text-dark)] mb-3 tracking-tight leading-tight">
                                IVF Success Simulator
                            </h3>

                            <p className="text-[0.95rem] text-[var(--color-text-muted)] leading-relaxed mb-7 max-w-[560px] mx-auto font-en">
                                See your estimated chance of a live birth over time, based on your age and AMH.
                                The model is checked against published IVF data.
                            </p>

                            <a
                                href="/en/simulator"
                                onClick={() => trackCtaClick("lp-en", "cta", "simulator")}
                                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[var(--color-text-dark)] text-white font-bold text-base rounded-full px-10 py-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                Try the Simulator →
                            </a>

                            <p className="text-[0.7rem] text-[var(--color-text-muted)] mt-4 font-en">
                                Free · No sign-up · For education, not medical advice
                            </p>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
