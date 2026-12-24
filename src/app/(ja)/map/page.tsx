import FacilityMapClient from "@/components/common/facility-map-client";

export const metadata = {
    title: "お産と不妊治療の施設マップ | 佐藤琢磨 生殖医療専門医",
    description: "全国の分娩施設と不妊治療の施設を地図で探せます。お産は無痛分娩の対応・小児科の体制、不妊治療は治療の範囲・診療の曜日と時間で絞り込めます。出産なび・地方厚生局の届出などの公的な情報によります。",
};

export default function MapPageJp() {
    return <FacilityMapClient />;
}
