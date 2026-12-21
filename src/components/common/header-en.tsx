"use client";
import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";

const IG_URL = "https://www.instagram.com/dr.sato.fertility.specialist/";
import { useState } from "react";

export default function HeaderEn() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-black/5 font-en">
            <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-3 flex items-center justify-between">
                <Link href="/en" className="flex items-center gap-2.5 min-w-0 text-[var(--color-text-dark)] hover:text-[var(--color-sage)]" aria-label="A Doctor's Guide to Women's Health & Preconception — home">
                    <Image src="/book-cover-thumb.png" alt="" width={24} height={41} className="h-[40px] w-auto rounded-[2px] shadow-[0_1px_4px_rgba(0,0,0,0.18)]" priority />
                    <span className="flex flex-col min-w-0 leading-tight">
                        <span className="font-bold text-[0.95rem] tracking-tight whitespace-nowrap">A Doctor&apos;s Guide</span>
                        <span className="text-[0.72rem] text-[var(--color-text-muted)] whitespace-nowrap overflow-hidden text-ellipsis">to Women&apos;s Health &amp; Preconception</span>
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-7 text-[0.85rem] font-medium text-[var(--color-text-mid)]">
                    <Link href="/en/blog" className="hover:text-[var(--color-sage)]">Blog</Link>
                    <Link href="/en/simulator" className="hover:text-[var(--color-sage)]">IVF Simulator</Link>
                    <Link href="/" className="text-[var(--color-text-muted)] hover:text-[var(--color-sage)]" hrefLang="ja">日本語</Link>
                    <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram @dr.sato.fertility.specialist" className="text-[var(--color-text-mid)] hover:text-[var(--color-blush)]">
                        <Instagram size={20} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                        href="https://amzn.to/4tRV6qk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[var(--color-blush)] text-white px-5 py-2 rounded-full text-[0.8rem] font-bold hover:bg-[#CF7A62]"
                    >
                        Get the Book →
                    </a>
                </nav>

                {/* Mobile menu button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Menu"
                    aria-expanded={open}
                >
                    <span className="text-xl" aria-hidden="true">{open ? '×' : '☰'}</span>
                </button>
            </div>

            {/* Mobile drawer */}
            {open && (
                <div className="md:hidden border-t border-black/5 bg-white">
                    <nav className="flex flex-col py-2 px-5">
                        <Link href="/en/blog" className="py-3 border-b border-black/5 text-[var(--color-text-mid)]" onClick={() => setOpen(false)}>Blog</Link>
                        <Link href="/en/simulator" className="py-3 border-b border-black/5 text-[var(--color-text-mid)]" onClick={() => setOpen(false)}>IVF Simulator</Link>
                        <Link href="/" className="py-3 border-b border-black/5 text-[var(--color-text-muted)]" hrefLang="ja" onClick={() => setOpen(false)}>日本語</Link>
                        <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="py-3 border-b border-black/5 text-[var(--color-text-mid)] flex items-center gap-2"><Instagram size={18} strokeWidth={1.75} aria-hidden="true" />Instagram</a>
                        <a href="https://amzn.to/4tRV6qk" target="_blank" rel="noopener noreferrer" className="py-3 text-[var(--color-blush)] font-bold">Get the Book →</a>
                    </nav>
                </div>
            )}
        </header>
    );
}
