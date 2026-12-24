import Link from "next/link";
import { Baby, Sprout } from "lucide-react";

// トップの右上に置く、施設マップへの入口。/map は ?t=funin で不妊治療のタブを開く
const ITEMS = [
    { href: "/map", label: "出産マップ", Icon: Baby },
    { href: "/map?t=funin", label: "治療マップ", Icon: Sprout },
];

export default function TopNav() {
    return (
        <nav aria-label="施設マップ" className="absolute top-3 right-3 md:top-6 md:right-8 z-30 flex gap-1.5 md:gap-2">
            {ITEMS.map(({ href, label, Icon }) => (
                <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-1.5 rounded-full border border-[#E8E4DC] bg-white/85 backdrop-blur-sm px-3 py-1.5 md:px-3.5 md:py-2 text-[0.74rem] md:text-[0.82rem] font-medium text-[#2C3E50] shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-[#CEAC66] hover:text-[#6C7D68] transition-colors"
                >
                    <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                    {label}
                </Link>
            ))}
        </nav>
    );
}
