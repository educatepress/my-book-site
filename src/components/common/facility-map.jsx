"use client";

// お産の施設・不妊治療の施設の地図（Google Maps JavaScript API）。
// データは public/data/maps/ の JSON。作り直しは ~/Desktop/claude1.nosync/お産の施設マップ_web/scripts/。
// 鍵は NEXT_PUBLIC_GMAPS_KEY（ttcguide.co と localhost だけで使えるよう Google 側で制限してある）。
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Baby, Building2, CalendarClock, Clock, LocateFixed, MapPinned, Microscope, RotateCcw, SlidersHorizontal, Sprout, Stethoscope } from "lucide-react";

const OSAN = {
  file: "/data/maps/osan.json",
  title: "お産の施設",
  lead: "全国の分娩施設。無痛分娩の対応と、小児科の体制で絞り込めます。",
  groups: [
    { g: "ep", label: "無痛分娩", icon: Clock, items: [
      { k: "24h", label: "希望で可・24時間対応", color: "#5E7F6E" },
      { k: "day", label: "希望で可・24時間ではない", color: "#D98871" },
      { k: "yes", label: "希望で可・時間は未登録", color: "#C9A35A" },
      { k: "med", label: "医学的な理由があるときのみ", color: "#7E6C9C" },
      { k: "na", label: "登録なし", color: "#B9B4AC" },
    ] },
    { g: "pc", label: "小児科", icon: Stethoscope, items: [
      { k: "nicu", label: "NICUあり", shape: "d" },
      { k: "ped", label: "小児科医が在籍", shape: "c" },
      { k: "none", label: "在籍の登録なし", shape: "s" },
    ] },
    { g: "tier", label: "施設の区分", icon: Building2, items: [
      { k: "3", label: "総合周産期センター" },
      { k: "2", label: "地域周産期センター" },
      { k: "2s", label: "県独自の協力病院など" },
      { k: "1", label: "一般の分娩施設" },
    ] },
  ],
  color: (d) => OSAN.groups[0].items.find((x) => x.k === d.ep).color,
  shape: (d) => OSAN.groups[1].items.find((x) => x.k === d.pc).shape,
  z: (d) => ({ 3: 4, 2: 3, "2s": 2, 1: 1 })[d.tier],
  note: "情報は厚生労働省「出産なび」の各施設の登録内容（2026年12月取得）です。周産期母子医療センターの区分は各都道府県の一覧、NICUは地方厚生局の届出によります。無痛分娩の「登録なし」は、行っていないという意味ではありません。受診の前に、各施設に最新の情報をご確認ください。この地図は特定の施設や分娩方法を勧めるものではありません。",
};

const FUNIN = {
  file: "/data/maps/funin.json",
  title: "不妊治療の施設",
  lead: "全国の不妊治療の施設。治療の範囲と、診療の曜日・時間で絞り込めます。",
  groups: [
    { g: "tier", label: "治療の範囲", icon: Microscope, items: [
      { k: "art", label: "体外受精・顕微授精まで", color: "#C8664B" },
      { k: "gen", label: "一般不妊治療（タイミング法・人工授精）", color: "#6F8FAF" },
    ] },
  ],
  // 条件：押すと「その条件に当てはまる施設だけ」に絞る（初めは押していない）
  conds: { label: "診療の時間", icon: CalendarClock, sub: "体外受精の施設のみ", items: [
    { k: "eve", label: "平日19時以降" },
    { k: "sat", label: "土曜" },
    { k: "sun", label: "日曜・祝日" },
  ] },
  color: (d) => FUNIN.groups[0].items.find((x) => x.k === d.tier).color,
  shape: () => "c",
  z: (d) => (d.tier === "art" ? 2 : 1),
  note: "施設は地方厚生局の届出（生殖補助医療管理料・一般不妊治療管理料）、顕微授精は日本産科婦人科学会の登録施設の一覧によります（2026年12月確認）。診療時間は医療情報ネット（2026年6月）の値で、体外受精の施設のうち照合できた施設だけに付いています。受診の前に、各施設に最新の情報をご確認ください。この地図は特定の施設や治療法を勧めるものではありません。",
};

const PREFS = ["北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県","茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県","新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県","徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"];
const CENTER = { lat: 36.2, lng: 137.8 };
// Google Cloud の「地図のスタイル」（サイトの配色に合わせた淡い地図）を結びつけた Map ID
const MAP_ID = "85389dcd892b654e5b3995ed"; // osan-map プロジェクトの ttcguide-facility-map（スタイル ttcguide-cream）
const DAYS = ["月", "火", "水", "木", "金", "土", "日", "祝"];

let mapsPromise;
function loadMaps() {
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    const cb = "__fmMapsReady";
    window[cb] = () => resolve(window.google.maps);
    const s = document.createElement("script");
    const q = new URLSearchParams({ key: process.env.NEXT_PUBLIC_GMAPS_KEY || "", v: "weekly", language: "ja", region: "JP", loading: "async", callback: cb });
    s.src = "https://maps.googleapis.com/maps/api/js?" + q;
    s.async = true;
    s.onerror = () => reject(new Error("maps"));
    document.head.append(s);
  });
  return mapsPromise;
}

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function infoOsan(d) {
  const w = el("div", null, "fm-iw");
  const tier = OSAN.groups[2].items.find((x) => x.k === d.tier).label;
  w.append(el("h2", d.name), el("span", tier, "fm-tier"));
  const ped = d.pedN === "" ? "登録なし" : Number(d.pedN) === 0 ? "0人" : d.pedN + "人（常勤換算）";
  const dl = el("dl");
  [["無痛分娩", OSAN.groups[0].items.find((x) => x.k === d.ep).label],
   ["NICU", d.nicu === "有" ? "あり" : d.nicu === "無" ? "なし" : "確認中"],
   ["小児科医", ped],
   ["年間の分娩", d.births ? "経腟 " + d.births + " ／ 帝王切開 " + d.cs : "登録なし"],
   ["住所", d.addr || "非公開"], ["電話", d.tel || "非公開"], ["登録の更新", d.upd || "不明"]]
    .forEach(([k, v]) => dl.append(el("dt", k), el("dd", v)));
  w.append(dl, links(d, "https://birth-navi.mhlw.go.jp/facilities/" + d.id, "出産なびの頁"));
  return w;
}

function infoFunin(d) {
  const w = el("div", null, "fm-iw");
  w.append(el("h2", d.name), el("span", d.tier === "art" ? "体外受精・顕微授精まで" : "一般不妊治療", "fm-tier"));
  const dl = el("dl");
  if (d.tier === "art") dl.append(el("dt", "顕微授精"), el("dd", d.icsi === "有" ? "学会の登録あり" : d.icsi === "無" ? "学会の登録なし" : "確認中"));
  dl.append(el("dt", "住所"), el("dd", d.addr || "非公開"), el("dt", "電話"), el("dd", d.tel || "非公開"));
  w.append(dl);
  if (d.hrs) {
    const t = el("table", null, "fm-hrs");
    d.hrs.forEach((h, i) => { const tr = el("tr"); tr.append(el("th", DAYS[i]), el("td", h || "休み")); t.append(tr); });
    w.append(el("div", "診療時間（医療情報ネット 2026年6月）", "fm-cap"), t);
  }
  w.append(links(d));
  return w;
}

function links(d, extra, extraLabel) {
  const L = el("div", null, "fm-links");
  const a = (href, text, main) => { const x = el("a", text, main ? "main" : ""); x.href = href; x.target = "_blank"; x.rel = "noopener"; L.append(x); };
  a("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.name + " " + (d.addr || "")), "Googleマップで開く", true);
  if (/^https:\/\//.test(d.url)) a(d.url, "公式サイト");
  if (extra) a(extra, extraLabel);
  return L;
}

export default function FacilityMap() {
  const [tab, setTab] = useState(null);
  const [counts, setCounts] = useState({});
  const [on, setOn] = useState({});
  const [conds, setConds] = useState(new Set());
  const [shown, setShown] = useState(0);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(true);
  const [failed, setFailed] = useState(false);
  const mapDiv = useRef(null);
  const st = useRef({ map: null, iw: null, markers: [], data: [], cache: {} });

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("t");
    setTab(t === "funin" ? "funin" : "osan");
  }, []);

  const conf = tab === "funin" ? FUNIN : OSAN;

  // タブが変わったら、データを読み、印を作り直す
  useEffect(() => {
    if (!tab) return;
    let dead = false;
    (async () => {
      let maps;
      try { maps = await loadMaps(); } catch { setFailed(true); return; }
      const s = st.current;
      if (!s.map) {
        const { Map, InfoWindow } = await maps.importLibrary("maps");
        await maps.importLibrary("marker");
        s.map = new Map(mapDiv.current, { center: CENTER, zoom: 5, mapId: MAP_ID, gestureHandling: "greedy",
          streetViewControl: false, mapTypeControl: false, fullscreenControl: false, clickableIcons: false });
        s.iw = new InfoWindow();
        s.map.addListener("zoom_changed", () => {
          const z = s.map.getZoom();
          mapDiv.current?.style.setProperty("--pz", z < 7 ? 0.7 : z < 9 ? 0.85 : z < 11 ? 1 : 1.2);
        });
      }
      const data = s.cache[tab] || (s.cache[tab] = await (await fetch(conf.file)).json());
      if (dead) return;
      s.markers.forEach((m) => (m.map = null));
      s.iw.close();
      s.data = data;
      const { AdvancedMarkerElement } = await maps.importLibrary("marker");
      s.markers = data.map((d) => {
        const p = el("div", null, "fm-pin " + conf.shape(d));
        p.style.background = conf.color(d);
        const m = new AdvancedMarkerElement({ position: { lat: d.lat, lng: d.lng }, content: p, title: d.name, zIndex: conf.z(d) });
        m.addListener("click", () => { s.iw.setContent(tab === "funin" ? infoFunin(d) : infoOsan(d)); s.iw.open({ map: s.map, anchor: m }); });
        return m;
      });
      const c = {}, o = {};
      conf.groups.forEach(({ g, items }) => { o[g] = new Set(items.map((x) => x.k)); items.forEach((x) => (c[g + ":" + x.k] = data.filter((d) => d[g] === x.k).length)); });
      conf.conds?.items.forEach((x) => (c["c:" + x.k] = data.filter((d) => d[x.k]).length));
      setCounts(c); setOn(o); setConds(new Set()); setTotal(data.length);
    })();
    return () => { dead = true; };
  }, [tab]); // eslint-disable-line react-hooks/exhaustive-deps

  // 絞り込みを地図に反映
  useEffect(() => {
    const s = st.current;
    if (!s.map || !s.markers.length || !Object.keys(on).length) return;
    let n = 0;
    s.markers.forEach((m, i) => {
      const d = s.data[i];
      const v = conf.groups.every(({ g }) => on[g]?.has(d[g])) && [...conds].every((k) => d[k]);
      if (v) n++;
      m.map = v ? s.map : null;
    });
    s.iw.close();
    setShown(n);
  }, [on, conds]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (g, k) => setOn((o) => { const s = new Set(o[g]); if (s.has(k)) s.delete(k); else s.add(k); return { ...o, [g]: s }; });
  const toggleCond = (k) => setConds((c) => { const s = new Set(c); if (s.has(k)) s.delete(k); else s.add(k); return s; });
  const reset = () => {
    const o = {}; conf.groups.forEach(({ g, items }) => (o[g] = new Set(items.map((x) => x.k))));
    setOn(o); setConds(new Set());
    st.current.map?.setCenter(CENTER); st.current.map?.setZoom(5);
  };
  const goPref = (p) => {
    const s = st.current; let pts = s.data.filter((d) => d.pref === p); if (!pts.length || !s.map) return;
    // 島など離れた施設で範囲が広がりすぎないよう、中心から遠い点を外して合わせる
    const med = (k) => { const v = pts.map((d) => d[k]).sort((x, y) => x - y); return v[v.length >> 1]; };
    const c = { lat: med("lat"), lng: med("lng") };
    const dist = (d) => Math.hypot(d.lat - c.lat, (d.lng - c.lng) * Math.cos((c.lat * Math.PI) / 180));
    const lim = 3 * [...pts].map(dist).sort((x, y) => x - y)[Math.floor(pts.length * 0.75)] + 0.05;
    const core = pts.filter((d) => dist(d) <= lim); if (core.length >= 3) pts = core;
    const b = new window.google.maps.LatLngBounds(); pts.forEach((d) => b.extend({ lat: d.lat, lng: d.lng })); s.map.fitBounds(b, 24);
  };
  const here = () => navigator.geolocation?.getCurrentPosition(
    (p) => { st.current.map?.setCenter({ lat: p.coords.latitude, lng: p.coords.longitude }); st.current.map?.setZoom(12); },
    () => {}, { timeout: 8000 });
  const switchTab = (t) => { if (t === tab) return; history.replaceState(null, "", t === "funin" ? "?t=funin" : location.pathname); setTab(t); };

  const Lab = ({ icon: I, children }) => <div className="fm-lab"><I size={14} strokeWidth={1.5} aria-hidden="true" />{children}</div>;

  return (
    <div className="fm">
      <style>{CSS}</style>
      <header className="fm-head">
        <div className="fm-top">
          <span className="fm-logo" aria-hidden="true"><MapPinned size={17} strokeWidth={1.5} /></span>
          <h1>{tab ? conf.title + "マップ" : "施設マップ"}</h1>
          <Link href="/" className="fm-home">ホームへ</Link>
        </div>
      </header>
      <div className="fm-tabs" role="tablist">
        {[["osan", "お産", Baby], ["funin", "不妊治療", Sprout]].map(([k, l, I]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => switchTab(k)}><I size={16} strokeWidth={1.5} aria-hidden="true" />{l}</button>
        ))}
        {tab && <p className="fm-lead">{conf.lead}</p>}
      </div>
      {tab && (
        <section className={"fm-filters" + (open ? "" : " closed")}>
          {conf.groups.map(({ g, label, icon, items }) => (
            <div className="fm-grp" key={tab + g}>
              <Lab icon={icon}>{label}</Lab>
              <div className="fm-chips">
                {items.map((x) => (
                  <button key={x.k} type="button" className="fm-chip" aria-pressed={!!on[g]?.has(x.k)} onClick={() => toggle(g, x.k)}>
                    {x.color && <span className="fm-sw c" style={{ "--c": x.color }} />}
                    {x.shape && <span className={"fm-sw " + x.shape} style={{ "--c": "#2C3E50" }} />}
                    {x.label}<span className="n">{counts[g + ":" + x.k] ?? ""}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          {conf.conds && (
            <div className="fm-grp">
              <Lab icon={conf.conds.icon}>{conf.conds.label}</Lab>
              <div className="fm-chips">
                {conf.conds.items.map((x) => (
                  <button key={x.k} type="button" className="fm-chip cond" aria-pressed={conds.has(x.k)} onClick={() => toggleCond(x.k)}>
                    {x.label}<span className="n">{counts["c:" + x.k] ?? ""}</span>
                  </button>
                ))}
                <span className="fm-sub">{conf.conds.sub}</span>
              </div>
            </div>
          )}
          <div className="fm-bar">
            <button type="button" className="fm-toggle" onClick={() => setOpen(!open)}><SlidersHorizontal size={14} strokeWidth={1.5} aria-hidden="true" />{open ? "閉じる" : "絞り込み"}</button>
            <select aria-label="都道府県へ移動" defaultValue="" onChange={(e) => goPref(e.target.value)}>
              <option value="">都道府県</option>
              {PREFS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <button type="button" onClick={here}><LocateFixed size={14} strokeWidth={1.5} aria-hidden="true" />現在地</button>
            <button type="button" onClick={reset}><RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" />元に戻す</button>
            <span className="fm-count">表示中 <b>{shown.toLocaleString()}</b><span> / {total.toLocaleString()}か所</span></span>
          </div>
        </section>
      )}
      <div className="fm-map" ref={mapDiv}>{failed && <p className="fm-fail">地図を読み込めませんでした。時間をおいて開き直してください。</p>}</div>
      {tab && <footer className="fm-note">{conf.note}</footer>}
    </div>
  );
}

const CSS = `
.fm{--navy:#2C3E50;--ink:#2C3E50;--sub:#4A5568;--muted:#9A9A9A;--line:#E8E4DC;--cream:#FAF8F5;--surface:#F2EFE9;--gold:#CEAC66;--terra:#C8664B;--sage-pale:#EFF5F0;
  display:flex;flex-direction:column;height:100dvh;background:var(--cream);color:var(--ink);font-family:var(--font-noto-sans),sans-serif;font-size:14px;line-height:1.55}
.fm *{box-sizing:border-box}
.fm button,.fm select{font-family:inherit}
.fm-head{background:var(--navy);border-bottom:3px solid var(--gold);padding:12px 20px}
.fm-top{display:flex;align-items:center;gap:10px}
.fm-logo{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid rgba(255,255,255,.55);color:#fff}
.fm h1{font-family:var(--font-zen-kaku),sans-serif;font-size:17px;font-weight:700;margin:0;color:#fff;letter-spacing:.04em}
.fm-home{margin-left:auto;font-size:12px;color:rgba(255,255,255,.75);text-decoration:none;border-bottom:1px solid rgba(206,172,102,.7);padding-bottom:1px}
.fm-home:hover{color:#fff}
.fm-tabs{display:flex;align-items:center;gap:6px;padding:12px 20px 0;flex-wrap:wrap}
.fm-tabs button{display:inline-flex;align-items:center;gap:7px;font-family:var(--font-zen-kaku),sans-serif;font-size:14px;font-weight:700;letter-spacing:.04em;border:1px solid var(--line);background:#fff;color:var(--sub);padding:7px 16px;border-radius:999px;cursor:pointer;transition:all .15s}
.fm-tabs button[aria-selected=true]{background:var(--navy);border-color:var(--navy);color:#fff}
.fm-lead{flex-basis:100%;color:var(--sub);font-size:12.5px;margin:8px 2px 0}
.fm-filters{background:#fff;border:1px solid var(--line);border-radius:14px;margin:10px 20px 12px;padding:10px 14px 10px;box-shadow:0 1px 2px rgba(44,62,80,.04)}
.fm-grp{display:flex;align-items:flex-start;gap:10px;padding:6px 0;border-bottom:1px dashed var(--line)}
.fm-grp:last-of-type{border-bottom:0}
.fm-lab{flex:0 0 96px;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--navy);padding-top:5px;letter-spacing:.03em}
.fm-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.fm-chip{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:4px 11px 4px 9px;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;line-height:1.35;transition:all .15s}
.fm-chip:hover{border-color:#cfc6b8}
.fm-chip[aria-pressed=false]{background:var(--surface);color:var(--muted);border-color:transparent}
.fm-chip .n{font-variant-numeric:tabular-nums;color:var(--muted);font-size:11px;font-family:var(--font-dm-sans),sans-serif}
.fm-chip.cond{padding-left:11px}
.fm-chip.cond[aria-pressed=false]{background:#fff;color:var(--ink);border-color:var(--line)}
.fm-chip.cond[aria-pressed=true]{background:var(--terra);border-color:var(--terra);color:#fff}
.fm-chip.cond[aria-pressed=true] .n{color:rgba(255,255,255,.8)}
.fm-sub{font-size:11px;color:var(--muted)}
.fm-sw{width:10px;height:10px;display:inline-block;flex:0 0 auto;background:var(--c)}
.fm-chip[aria-pressed=false] .fm-sw{background:transparent;box-shadow:inset 0 0 0 1.2px var(--c);opacity:.6}
.fm-sw.c{border-radius:50%}
.fm-sw.d{transform:rotate(45deg) scale(.85);border-radius:1.5px}
.fm-sw.s{border-radius:50%;width:7px;height:7px;margin:0 1.5px}
.fm-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px}
.fm-bar select,.fm-bar button{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:5px 10px;color:var(--ink);cursor:pointer}
.fm-bar button:hover,.fm-bar select:hover{border-color:#cfc6b8}
.fm-toggle{display:none !important}
.fm-count{margin-left:auto;font-size:12px;color:var(--sub)}
.fm-count b{color:var(--navy);font-size:16px;font-family:var(--font-dm-sans),sans-serif;font-weight:700}
.fm-count span{color:var(--muted)}
.fm-map{flex:1;min-height:320px;position:relative;--pz:.7;border-top:1px solid var(--line)}
.fm-fail{position:absolute;inset:auto 16px 16px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:13px}
.fm-note{background:#fff;border-top:1px solid var(--line);padding:7px 20px;font-size:11px;color:var(--muted);line-height:1.6}
.fm-pin{border:1.5px solid #fff;box-shadow:0 1px 2px rgba(44,62,80,.35);cursor:pointer}
.fm-pin.c{width:calc(13px*var(--pz));height:calc(13px*var(--pz));border-radius:50%}
.fm-pin.d{width:calc(13px*var(--pz));height:calc(13px*var(--pz));transform:rotate(45deg);border-radius:2px}
.fm-pin.s{width:calc(9px*var(--pz));height:calc(9px*var(--pz));border-radius:50%}
.fm-iw{max-width:290px;font-family:var(--font-noto-sans),sans-serif;font-size:13px;line-height:1.55;color:#2C3E50}
.fm-iw h2{font-family:var(--font-zen-kaku),sans-serif;font-size:15.5px;margin:0 0 5px;font-weight:700;letter-spacing:.02em}
.fm-tier{display:inline-block;font-size:11px;background:#EFF5F0;color:#6C7D68;border-radius:4px;padding:1px 7px;margin-bottom:8px}
.fm-iw dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:0 0 10px}
.fm-iw dt{color:#9A9A9A;font-size:12px}
.fm-iw dd{margin:0}
.fm-cap{font-size:11px;color:#9A9A9A;margin:2px 0 3px}
.fm-hrs{border-collapse:collapse;font-size:12px;margin:0 0 10px}
.fm-hrs th{font-weight:700;color:#6C7D68;padding:1px 10px 1px 0;text-align:left;vertical-align:top}
.fm-hrs td{padding:1px 0;font-family:var(--font-dm-sans),sans-serif}
.fm-links{display:flex;flex-wrap:wrap;gap:6px}
.fm-links a{font-size:12px;border:1px solid #E8E4DC;border-radius:8px;padding:4px 10px;text-decoration:none;color:#2C3E50}
.fm-links a.main{background:#C8664B;color:#fff;border-color:#C8664B}
@media (max-width:640px){
  .fm-head{padding:10px 16px}
  .fm h1{font-size:16px}
  .fm-tabs{padding:10px 16px 0}
  .fm-tabs button{padding:6px 14px;font-size:13.5px}
  .fm-lead{font-size:11.5px}
  .fm-filters{margin:8px 0 0;border-radius:0;border-left:0;border-right:0;padding:4px 0 8px}
  .fm-grp{gap:6px;align-items:center;padding:5px 0}
  .fm-lab{flex:0 0 auto;width:84px;padding:0 0 0 16px;font-size:11.5px;box-sizing:content-box}
  .fm-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-right:16px}
  .fm-chips::-webkit-scrollbar{display:none}
  .fm-chip{white-space:nowrap;font-size:12px}
  .fm-sub{white-space:nowrap}
  .fm-bar{padding:8px 16px 0;gap:6px}
  .fm-bar select,.fm-bar button{font-size:12px;padding:5px 8px}
  .fm-count{font-size:11.5px}
  .fm-toggle{display:inline-flex !important}
  .fm-filters.closed .fm-grp{display:none}
  .fm-note{font-size:10.5px;max-height:5.4em;overflow:auto;padding:6px 16px}
}
`;
