"use client";

import dynamic from "next/dynamic";

const FacilityMap = dynamic(() => import("@/components/common/facility-map"), {
    ssr: false,
    loading: () => <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", color: "#7c8599", fontSize: 14 }}>地図を読み込み中...</div>,
});

export default function FacilityMapClient() {
    return <FacilityMap />;
}
