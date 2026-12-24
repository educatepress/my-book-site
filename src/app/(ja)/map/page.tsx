import FacilityMapClient from "@/components/common/facility-map-client";

const TITLE = "お産と不妊治療の施設マップ";
const DESCRIPTION = "全国の分娩施設と不妊治療の施設を地図で探せます。お産は無痛分娩の対応・小児科の体制、不妊治療は治療の範囲・診療の曜日と時間で絞り込めます。出産なび・地方厚生局の届出などの公的な情報によります。";

// QRコードで患者さんに渡す想定なので、本の宣伝に見えないよう、書名・著者名・本のロゴを出さない
// （openGraph / twitter はサイト共通の本の設定を上書きする）
export const metadata = {
    title: TITLE,
    description: DESCRIPTION,
    openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.ttcguide.co/map" },
    twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function MapPageJp() {
    return <FacilityMapClient />;
}
