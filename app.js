// SEOUL mission map — 재영 & 정우
import { STYLE } from "./style.js?v=1796972421";
const FB = { apiKey: "AIzaSyCRLVEeunu1oi7sXp1a7WnUe1E1I-knP3I", projectId: "seoul-mission-50791", authDomain: "seoul-mission-50791.firebaseapp.com" };
const FBV = "10.12.2";

const LL = (lat, lng) => [lng, lat];
const inSeoul = (lat, lng) => lat > 37.41 && lat < 37.72 && lng > 126.76 && lng < 127.19;
const mobile = () => innerWidth < 760;

const CATS = [
  ["맛집", '<path d="M6 3v8M4 3v5a2 2 0 0 0 4 0V3M6 11v10M17 3c-2 2-3 5-3 8h3v10"/>'],
  ["카페", '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>'],
  ["쇼핑", '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>'],
  ["구경", '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>'],
  ["야경", '<path d="M19 15A8 8 0 0 1 9 4a8 8 0 1 0 10 11z"/>'],
  ["액티비티", '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/>'],
  ["기타", '<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>']
];
const PLACES = [["N서울타워",37.5512,126.9882],["경복궁",37.5796,126.977],["북촌한옥마을",37.5826,126.983],["익선동",37.5743,126.9898],["광장시장",37.57,126.9996],["명동",37.5636,126.985],["남대문시장",37.5594,126.9775],["동대문 DDP",37.5665,127.0092],["성수동",37.5446,127.0557],["서울숲",37.5444,127.0374],["홍대",37.5563,126.9236],["연남동",37.566,126.925],["망원시장",37.556,126.9065],["망원한강공원",37.555,126.895],["이태원",37.5345,126.9946],["한남동",37.534,127.001],["해방촌",37.543,126.987],["경리단길",37.539,126.99],["여의도한강공원",37.5284,126.933],["더현대 서울",37.5259,126.9284],["반포한강공원",37.511,126.996],["세빛섬",37.5113,126.9945],["가로수길",37.5205,127.0229],["압구정로데오",37.527,127.04],["코엑스 별마당도서관",37.51,127.059],["봉은사",37.515,127.0573],["롯데월드",37.5111,127.098],["롯데월드타워 서울스카이",37.5126,127.1025],["석촌호수",37.5097,127.104],["올림픽공원",37.5207,127.1216],["잠실야구장",37.5122,127.0719],["뚝섬한강공원",37.5292,127.0697],["낙산공원",37.5806,127.0076],["대학로",37.5822,127.0019],["인사동",37.5743,126.9853],["청계천",37.5694,126.9781],["광화문광장",37.5725,126.9769],["덕수궁",37.5658,126.9751],["서촌",37.58,126.97],["창덕궁",37.5794,126.991],["청와대",37.5866,126.9748],["하늘공원",37.5684,126.8854],["신촌",37.5559,126.9368],["건대 커먼그라운드",37.5413,127.0657],["노량진수산시장",37.5134,126.9407],["북서울꿈의숲",37.6205,127.041],["문래창작촌",37.515,126.895],["을지로 힙지로",37.5663,126.9918],["강남역",37.4979,127.0276],["신사동",37.5163,127.0201],["용산 아이파크몰",37.5292,126.9648],["국립중앙박물관",37.524,126.9804],["남산골한옥마을",37.5593,126.9942],["응봉산",37.5486,127.0306],["북한산",37.6586,126.978],["서울식물원",37.5694,126.835],["전쟁기념관",37.5365,126.9773],["삼청동",37.585,126.982],["서울역",37.5547,126.9707],["잠실 롯데월드몰",37.5139,127.104]];
const EXAMPLES = [
  { t: "남산타워 야경 보기", who: "both", cat: "야경", place: "N서울타워", note: "케이블카 타고 올라가서 자물쇠 걸기", lat: 37.5512, lng: 126.9882 },
  { t: "광장시장 빈대떡 + 육회", who: "a", cat: "맛집", place: "광장시장", note: "마약김밥도 하나", lat: 37.57, lng: 126.9996 },
  { t: "성수 카페 투어", who: "b", cat: "카페", place: "성수동", note: "아이스 아메리카노로 부탁해. 너무 졸려", lat: 37.5446, lng: 127.0557 },
  { t: "롯데월드 교복 데이트", who: "b", cat: "액티비티", place: "롯데월드", note: "", lat: 37.5111, lng: 127.098 },
  { t: "한강에서 편의점 라면", who: "both", cat: "맛집", place: "여의도한강공원", note: "춥게 입고 가지 말기", lat: 37.5284, lng: 126.933 },
  { t: "경복궁 한복 사진", who: "b", cat: "구경", place: "경복궁", note: "한복 입으면 입장 무료", lat: 37.5796, lng: 126.977 },
  { t: "홍대 인생네컷", who: "a", cat: "액티비티", place: "홍대", note: "", lat: 37.5563, lng: 126.9236 }
];

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const HEART = c => `<svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M7.5 12.5 1.6 6.9A3.6 3.6 0 0 1 7.5 2.4a3.6 3.6 0 0 1 5.9 4.5Z" fill="${c}"/></svg>`;
const COL = { a: "var(--blue)", b: "var(--pink)", both: "var(--gold)" };
const LKEY = "seoulMissions.site.v1";

let names = { a: "재영", b: "정우", homeA: null, homeB: null };
const okHome = h => h && isFinite(h.lat) && isFinite(h.lng) ? { lat: +h.lat, lng: +h.lng } : null;
const cleanNames = v => ({ a: String(v.a || "재영").slice(0, 10), b: String(v.b || "정우").slice(0, 10), homeA: okHome(v.homeA), homeB: okHome(v.homeB) });
let placeFor = "mission";
let missions = new Map();
let sel = null, tab = "map", catF = null, brief = { st: "open", who: "all" };
let store = null; // {put, patch, del, setNames}
let me = null;    // L.LatLng of player

const W3 = w => (["a", "b", "both"].includes(w) ? w : "both");
const ok = m => m && typeof m.t === "string" && isFinite(m.lat) && isFinite(m.lng);
const initial = w => w === "both" ? "둘" : esc((names[w] || "?").trim().charAt(0) || "?");
function batchim(s) { const c = s.charCodeAt(s.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : -1; }
const subj = n => n + (batchim(n) > 0 ? "이가" : "가");
const appr = w => w === "both" ? "둘 다 좋아할 거야" : subj(names[w]) + " 좋아할 거야";
const ro = s => { const b = batchim(s); return b > 0 && b !== 8 ? "으로" : "로"; };
const fmtD = d => { const p = String(d || "").split("-").map(Number); return p[1] ? `${p[1]}/${p[2]}` : ""; };
const isNew = m => !m.done && m.createdAt && Date.now() - m.createdAt < 864e5;
const list = () => [...missions.values()].filter(ok);

/* ---------- map ---------- */
const START = [126.995, 37.552];
const map = new maplibregl.Map({
  container: "map", style: STYLE, center: START, zoom: mobile() ? 13.4 : 13.8, minZoom: 10, maxZoom: 18.5,
  maxBounds: [[126.45, 37.25], [127.55, 37.9]], dragRotate: false, pitchWithRotate: false, touchPitch: false,
  doubleClickZoom: false, attributionControl: false,
  localIdeographFontFamily: "'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
});
map.touchZoomRotate.disableRotation();
map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");
let mapReady = false;
map.on("load", () => { mapReady = true; renderRoute(); });
map.on("error", e => console.warn(e && e.error));

const markers = new Map();
let meMk = null, mkClick = 0;

function renderMarkers() {
  const vis = list().filter(m => !catF || m.cat === catF);
  const ids = new Set(vis.map(m => m.id));
  for (const [id, mk] of markers) if (!ids.has(id)) { mk.remove(); markers.delete(id); }
  for (const m of vis) {
    const w = W3(m.who);
    const html = `<div class="blip ${m.done ? "b-done" : "b-" + w}">${m.done ? "✓" : initial(w)}</div>`;
    let mk = markers.get(m.id);
    if (!mk) {
      const el = document.createElement("button");
      el.type = "button"; el.className = "mk";
      el.addEventListener("click", ev => { ev.stopPropagation(); mkClick = Date.now(); select(el.dataset.id, false); });
      mk = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(LL(m.lat, m.lng)).addTo(map);
      markers.set(m.id, mk);
    }
    const el = mk.getElement();
    el.dataset.id = m.id;
    if (el._h !== html) { el.innerHTML = html; el._h = html; }
    mk.setLngLat(LL(m.lat, m.lng));
    el.setAttribute("aria-label", m.t);
    el.classList.toggle("sel", sel === m.id);
    el.style.zIndex = sel === m.id ? 3 : m.done ? 1 : 2;
  }
}
const homeMk = {};
const HOUSE = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#fff"/></svg>';
function renderHomes() {
  for (const k of ["a", "b"]) {
    const h = names["home" + k.toUpperCase()];
    if (!h) { if (homeMk[k]) { homeMk[k].remove(); delete homeMk[k]; } continue; }
    if (!homeMk[k]) {
      const el = document.createElement("button"); el.type = "button"; el.className = "mk home";
      el.addEventListener("click", ev => { ev.stopPropagation(); mkClick = Date.now(); const hh = names["home" + k.toUpperCase()]; if (hh) map.flyTo({ center: LL(hh.lat, hh.lng), zoom: Math.max(map.getZoom(), 15) }); });
      homeMk[k] = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(LL(h.lat, h.lng)).addTo(map);
    }
    const el = homeMk[k].getElement();
    const html = `<div class="hblip b-${k}">${HOUSE}</div><span class="hname">${esc(names[k])} 집</span>`;
    if (el._h !== html) { el.innerHTML = html; el._h = html; }
    el.setAttribute("aria-label", names[k] + " 집");
    homeMk[k].setLngLat(LL(h.lat, h.lng));
  }
}
function renderRoute() {
  if (!mapReady) return;
  const m = sel && missions.get(sel);
  const fc = { type: "FeatureCollection", features: [] };
  if (ok(m) && me && !m.done) fc.features.push({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [me, LL(m.lat, m.lng)] } });
  map.getSource("route")?.setData(fc);
}

/* ---------- select & card ---------- */
function select(id, fly = true) {
  sel = id; render();
  const m = id && missions.get(id);
  if (!ok(m)) return;
  if (mobile()) map.flyTo({ center: LL(m.lat, m.lng), zoom: fly ? Math.max(map.getZoom(), 14.5) : map.getZoom(), offset: [0, -innerHeight * 0.18], duration: 500 });
  else if (fly) map.flyTo({ center: LL(m.lat, m.lng), zoom: Math.max(map.getZoom(), 14.5), duration: 600 });
}
function renderCard() {
  const card = $("#card"), m = sel && missions.get(sel);
  if (!ok(m) || tab !== "map") { card.classList.remove("on"); document.body.classList.remove("cardon"); return; }
  const w = W3(m.who);
  const meta = [m.cat, m.place, fmtD(m.date) && fmtD(m.date) + " 예정"].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("");
  card.style.borderTopColor = m.done ? "var(--green)" : COL[w];
  card.innerHTML = `${isNew(m) ? '<span class="newtag">NEW MISSION</span>' : ""}
  <div class="ch"><span class="av" style="background:${m.done ? "#6b7088" : COL[w]};${w === "both" && !m.done ? "color:#3a2400" : ""}">${initial(w)}</span><h2>${esc(m.t)}</h2></div>
  <div class="who">${HEART("#e46aa6")}<span>${esc(appr(w))}</span></div>
  ${m.note ? `<p class="cd">${esc(m.note)}</p>` : ""}
  ${meta ? `<div class="meta">${meta}</div>` : ""}
  ${m.done ? `<div class="donebadge">✓ MISSION PASSED${m.doneAt ? " · " + new Date(m.doneAt).toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" }) : ""}</div>` : ""}
  <div class="acts">${m.done ? '<button type="button" data-a="undo">다시 진행 중으로</button>' : '<button type="button" class="pri" data-a="done">미션 완료</button>'}<a href="${dest(m)}" target="_blank" rel="noopener">길찾기</a><button type="button" data-a="edit">수정</button><button type="button" data-a="del">삭제</button></div>
  <button type="button" class="x" data-a="close" aria-label="닫기">✕</button>`;
  card.classList.add("on"); document.body.classList.add("cardon");
}
const dest = m => `https://map.kakao.com/link/to/${encodeURIComponent((m.place || m.t).slice(0, 40))},${m.lat},${m.lng}`;
$("#card").addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || !sel) return;
  const a = b.dataset.a, id = sel;
  if (a === "done" || a === "undo") toggleDone(id); else if (a === "edit") openForm(id); else if (a === "del") remove(id); else if (a === "close") select(null);
});

/* ---------- hud ---------- */
function renderHud() {
  const all = list(), d = all.filter(m => m.done).length;
  $("#cHeart").innerHTML = `♥ ${(d * 100).toLocaleString()} <i style="background:var(--purple)"></i>`;
  $("#cDone").innerHTML = `${d} / ${all.length} <i style="background:var(--green)"></i>`;
  const m = sel && missions.get(sel), o = $("#obj");
  if (ok(m) && !m.done) { const p = m.place || m.t; o.innerHTML = `<em>${esc(p)}</em>${ro(p)} 이동`; }
  else if (ok(m)) o.textContent = "미션 완료!";
  else o.textContent = all.length ? "블립을 눌러 미션을 확인해" : "지도를 길게 눌러 첫 미션을 추가해";
  $("#namesBtn").textContent = `${names.a} & ${names.b}`;
}
function renderRail() {
  $("#rail").innerHTML = `<button type="button" class="top${catF ? "" : " on"}" data-c="" aria-label="우리 집 보기"><svg viewBox="-12 -16 24 30"><path d="M0 -15 L11 12 L0 6 L-11 12 Z" fill="#23263a"/></svg><span class="tip">우리 집</span></button>` +
    CATS.map(([c, p]) => `<button type="button" data-c="${c}" class="${catF === c ? "on" : ""}" aria-label="${c}만 보기" aria-pressed="${catF === c}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg><span class="tip">${c}</span></button>`).join("");
}
$("#rail").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; catF = b.dataset.c || null; renderRail(); render(); if (!b.dataset.c) showHomes(); });
function showHomes() {
  setTab("map"); select(null);
  const hs = [names.homeA, names.homeB].filter(Boolean);
  if (!hs.length) { toast("각자 집 위치를 먼저 찍어줘"); openNames(); return; }
  if (hs.length === 1) { map.flyTo({ center: LL(hs[0].lat, hs[0].lng), zoom: 15 }); return; }
  const lngs = hs.map(h => h.lng), lats = hs.map(h => h.lat);
  map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
    { padding: mobile() ? { top: 170, bottom: 120, left: 50, right: 50 } : { top: 150, bottom: 130, left: 160, right: 160 }, maxZoom: 15.5, duration: 900 });
}
function tick() { $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase(); }
tick(); setInterval(tick, 15000);

/* ---------- tabs ---------- */
function setTab(t) {
  tab = t;
  document.querySelectorAll(".tabs [data-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tab === t));
  $("#pBrief").classList.toggle("on", t === "brief"); $("#mList").textContent = t === "map" ? "목록" : "지도"; $("#pProg").classList.toggle("on", t === "progress");
  render();
}
document.querySelectorAll(".tabs [data-tab]").forEach(b => b.onclick = () => setTab(b.dataset.tab));
const TABS = ["map", "brief", "progress"];

function renderBrief() {
  if (tab !== "brief") return;
  const cnt = { open: 0, done: 0, all: 0 };
  const byWho = list().filter(m => brief.who === "all" || m.who === brief.who);
  for (const m of byWho) { cnt.all++; m.done ? cnt.done++ : cnt.open++; }
  $("#bSt").innerHTML = [["open", "진행 중"], ["done", "완료"], ["all", "전체"]].map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${brief.st === k}">${t} ${cnt[k]}</button>`).join("");
  $("#bWho").innerHTML = [["all", "모두", ""], ["a", names.a, "a"], ["b", names.b, "b"], ["both", "같이", "both"]].map(([k, t, c]) => `<button type="button" data-w="${k}" aria-pressed="${brief.who === k}">${c ? `<i style="background:${COL[c]}"></i>` : ""}${esc(t)}</button>`).join("");
  const arr = byWho.filter(m => brief.st === "all" || (brief.st === "done") === !!m.done)
    .sort((a, b) => (!!a.done - !!b.done) || String(a.date || "9").localeCompare(String(b.date || "9")) || (b.createdAt || 0) - (a.createdAt || 0));
  const L_ = $("#bList");
  if (!arr.length) {
    L_.innerHTML = store === null ? `<li class="empty">불러오는 중…</li>` : missions.size ? `<li class="empty"><b>여기엔 없어</b>다른 필터를 봐봐.</li>` :
      `<li class="empty"><b>아직 미션이 없어</b>지도를 길게 누르거나 ‘+ 새 미션’으로 추가해.<br><button type="button" id="seed">예시 미션 7개 넣기</button></li>`;
  } else L_.innerHTML = arr.map(m => {
    const w = W3(m.who), sub = [m.place, m.cat, fmtD(m.date)].filter(Boolean).map(esc).join(" · ");
    return `<li class="li${m.done ? " done" : ""}${sel === m.id ? " sel" : ""}" data-id="${esc(m.id)}" tabindex="0"><span class="av" style="background:${m.done ? "#6b7088" : COL[w]};${w === "both" && !m.done ? "color:#3a2400" : ""}">${m.done ? "✓" : initial(w)}</span><span class="t"><b>${esc(m.t)}</b><small>${sub || esc(appr(w))}</small></span><button type="button" class="ck" aria-label="${m.done ? "완료 취소" : "완료"}"><span>${m.done ? '<svg width="14" height="11" viewBox="0 0 14 11"><path d="M1 5.5 5 9.5 13 1.5" stroke="#0d1a12" stroke-width="2.6" fill="none"/></svg>' : ""}</span></button></li>`;
  }).join("");
  const d = (sel && missions.get(sel)) || arr[0];
  if (ok(d)) {
    const w = W3(d.who);
    $("#bDet").style.borderTopColor = COL[w];
    $("#bDet").innerHTML = `<h2>${esc(d.t)}</h2><div class="who" style="margin-top:12px">${HEART("#e46aa6")}<span>${esc(appr(w))}</span></div>${d.note ? `<p class="cd">${esc(d.note)}</p>` : ""}<div class="meta">${[d.cat, d.place, fmtD(d.date)].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</div><div class="acts"><button type="button" class="pri" data-go="${esc(d.id)}">지도에서 보기</button><a href="${dest(d)}" target="_blank" rel="noopener">길찾기</a></div>`;
  } else $("#bDet").innerHTML = `<p class="cd" style="margin:0">미션을 고르면 여기 자세히 보여.</p>`;
}
$("#bSt").onclick = e => { const b = e.target.closest("button"); if (b) { brief.st = b.dataset.s; renderBrief(); } };
$("#bWho").onclick = e => { const b = e.target.closest("button"); if (b) { brief.who = b.dataset.w; renderBrief(); } };
$("#bList").onclick = e => {
  if (e.target.id === "seed") { seed(); return; }
  const li = e.target.closest(".li"); if (!li) return;
  if (e.target.closest(".ck")) { toggleDone(li.dataset.id); return; }
  if (innerWidth < 760) { setTab("map"); select(li.dataset.id); } else { sel = li.dataset.id; renderBrief(); }
};
$("#bList").onkeydown = e => { if (e.key === "Enter" && e.target.classList.contains("li")) { setTab("map"); select(e.target.dataset.id); } };
$("#bDet").onclick = e => { const b = e.target.closest("[data-go]"); if (b) { setTab("map"); select(b.dataset.go); } };
$("#bAdd").onclick = () => openForm(null);

function renderProg() {
  if (tab !== "progress") return;
  const all = list(), done = all.filter(m => m.done), pct = all.length ? Math.round(done.length / all.length * 100) : 0;
  const row = (k, t) => { const a = all.filter(m => W3(m.who) === k), d = a.filter(m => m.done).length; return `<div class="stat"><small>${esc(t)}</small><b>${d} / ${a.length}</b><div class="bar"><i style="width:${a.length ? d / a.length * 100 : 0}%;background:${COL[k]}"></i></div></div>`; };
  const hist = [...done].sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 12);
  $("#progIn").innerHTML = `<div class="ph"><h1>PROGRESS</h1><button type="button" class="add" id="pSet" style="background:var(--slate2)">이름 · 집 설정</button></div>
  <div class="big"><small style="color:var(--mute)">전체 완료율</small><div style="display:flex;align-items:baseline;gap:16px;flex-wrap:wrap"><b>${pct}%</b><span class="cn" style="font-size:26px;font-weight:700;color:#ff9acb">♥ 호감도 ${(done.length * 100).toLocaleString()}</span></div><div class="bar"><i style="width:${pct}%;background:linear-gradient(90deg,var(--pink),var(--purple))"></i></div></div>
  <div class="prog">${row("a", names.a + "의 미션")}${row("b", names.b + "의 미션")}${row("both", "같이 하고 싶은 거")}</div>
  <div class="hist"><h3>MISSIONS PASSED</h3>${hist.length ? hist.map(m => `<div><span class="av" style="width:26px;height:26px;font-size:13px;background:${COL[W3(m.who)]}">${initial(W3(m.who))}</span>${esc(m.t)}<time>${m.doneAt ? new Date(m.doneAt).toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" }) : ""}</time></div>`).join("") : '<div style="color:var(--mute)">아직 완료한 미션이 없어. 첫 미션 깨러 가자!</div>'}</div>`;
}

$("#progIn").addEventListener("click", e => { if (e.target.id === "pSet") openNames(); });
function render() {
  if (sel && !missions.has(sel)) sel = null;
  renderMarkers(); renderHomes(); renderRoute(); renderCard(); renderHud(); renderBrief(); renderProg();
}

/* ---------- placing / adding ---------- */
let F = {};
function startPlacing(forWhat) {
  placeFor = typeof forWhat === "string" ? forWhat : "mission";
  $("#plT").textContent = placeFor === "mission" ? "미션 위치를 지도에서 눌러줘" : `${names[placeFor === "homeA" ? "a" : "b"]} 집 위치를 지도에서 눌러줘`;
  setTab("map"); select(null); document.body.classList.add("placing");
}
function stopPlacing() { document.body.classList.remove("placing"); }
map.on("click", e => {
  if (Date.now() - mkClick < 400) return;
  const la = e.lngLat.lat, ln = e.lngLat.lng;
  if (document.body.classList.contains("placing") && placeFor !== "mission") { stopPlacing(); N[placeFor] = { lat: +la.toFixed(5), lng: +ln.toFixed(5) }; reopenNames(); return; }
  if (document.body.classList.contains("placing")) { stopPlacing(); if (F.reopen) { F.lat = +la.toFixed(5); F.lng = +ln.toFixed(5); F.fromPreset = false; $("#fOv").classList.add("on"); drawLoc(); } else openForm(null, [la, ln]); return; }
  if (sel) select(null);
});
const addAt = e => { if (tab !== "map" || document.body.classList.contains("placing")) return; openForm(null, [e.lngLat.lat, e.lngLat.lng]); };
map.on("contextmenu", addAt); map.on("dblclick", addAt);
let lpT = 0, lpP = null;
map.on("touchstart", e => { clearTimeout(lpT); if (e.originalEvent.touches.length !== 1) return; lpP = e.point; lpT = setTimeout(() => addAt(e), 600); });
map.on("touchmove", e => { if (lpP && (Math.abs(e.point.x - lpP.x) > 8 || Math.abs(e.point.y - lpP.y) > 8)) clearTimeout(lpT); });
map.on("touchend", () => clearTimeout(lpT)); map.on("movestart", e => { if (e.originalEvent) clearTimeout(lpT); });
$("#plX").onclick = () => { stopPlacing(); if (placeFor !== "mission") reopenNames(); else if (F.reopen) $("#fOv").classList.add("on"); };

function openForm(id, pt) {
  const m = id ? missions.get(id) : null;
  F = m ? { ...m, id } : { id: null, t: "", who: "both", cat: catF || "맛집", place: "", note: "", date: "", lat: null, lng: null };
  F.reopen = true;
  if (pt) { F.lat = +pt[0].toFixed(5); F.lng = +pt[1].toFixed(5); }
  $("#fT").textContent = m ? "EDIT MISSION" : "NEW MISSION";
  $("#fTitle").value = F.t || ""; $("#fPlace").value = F.place || ""; $("#fNote").value = F.note || ""; $("#fDate").value = F.date || ""; $("#fErr").textContent = "";
  drawSeg(); drawSug(); drawLoc(); $("#fOv").classList.add("on"); setTimeout(() => $("#fTitle").focus(), 40);
}
function drawSeg() {
  $("#fWho").innerHTML = [["a", names.a], ["b", names.b], ["both", "둘 다"]].map(([k, t]) => `<button type="button" data-v="${k}" aria-pressed="${F.who === k}"><i style="background:${COL[k]}"></i>${esc(t)}</button>`).join("");
  $("#fCat").innerHTML = CATS.map(([c]) => `<button type="button" data-v="${c}" aria-pressed="${F.cat === c}">${c}</button>`).join("");
}
function drawSug() {
  const q = $("#fPlace").value.trim().replace(/\s/g, "");
  const hit = q ? PLACES.filter(p => p[0].replace(/\s/g, "").includes(q)).slice(0, 8) : [];
  $("#fSug").innerHTML = hit.map(p => `<button type="button" data-i="${PLACES.indexOf(p)}">${esc(p[0])}</button>`).join("");
}
function drawLoc() {
  $("#fLoc").innerHTML = F.lat != null ? `<span>위치</span><b>${F.fromPreset && F.place ? esc(F.place) : "지도에 찍은 곳"}</b><button type="button" id="fPick">지도에서 다시 찍기</button>` : `<span class="no">아직 위치가 없어</span><button type="button" id="fPick">지도에서 찍기</button>`;
}
$("#fWho").onclick = e => { const b = e.target.closest("button"); if (b) { F.who = b.dataset.v; drawSeg(); } };
$("#fCat").onclick = e => { const b = e.target.closest("button"); if (b) { F.cat = b.dataset.v; drawSeg(); } };
$("#fPlace").oninput = () => { F.place = $("#fPlace").value.trim(); drawSug(); };
$("#fSug").onclick = e => { const b = e.target.closest("button"); if (!b) return; const p = PLACES[+b.dataset.i]; F.place = p[0]; F.lat = p[1]; F.lng = p[2]; F.fromPreset = true; $("#fPlace").value = p[0]; $("#fSug").innerHTML = ""; drawLoc(); };
$("#fLoc").onclick = e => { if (e.target.id !== "fPick") return; F.t = $("#fTitle").value; F.note = $("#fNote").value; F.date = $("#fDate").value; F.place = $("#fPlace").value.trim(); $("#fOv").classList.remove("on"); startPlacing("mission"); };
$("#fCancel").onclick = () => $("#fOv").classList.remove("on");
$("#fOv").addEventListener("click", e => { if (e.target.id === "fOv") $("#fOv").classList.remove("on"); });
$("#form").onsubmit = e => {
  e.preventDefault();
  const t = $("#fTitle").value.trim();
  if (!t) { $("#fErr").textContent = "미션 이름을 적어줘"; $("#fTitle").focus(); return; }
  if (F.lat == null) { $("#fErr").textContent = "장소를 고르거나 지도에서 위치를 찍어줘"; return; }
  const id = F.id || ("m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  const old = F.id ? missions.get(F.id) : null;
  const obj = { t, who: F.who, cat: F.cat, place: $("#fPlace").value.trim(), note: $("#fNote").value.trim(), date: $("#fDate").value || "", lat: F.lat, lng: F.lng, done: !!(old && old.done), doneAt: (old && old.doneAt) || null, createdAt: (old && old.createdAt) || Date.now() };
  $("#fOv").classList.remove("on");
  store.put(id, obj); sel = id; setTab("map");
  map.flyTo({ center: LL(obj.lat, obj.lng), zoom: Math.max(map.getZoom(), 14.5), offset: mobile() ? [0, -innerHeight * 0.18] : [0, 0], duration: 600 });
};

/* ---------- actions ---------- */
function toggleDone(id) {
  const m = missions.get(id); if (!m) return;
  if (m.done) store.patch(id, { done: false, doneAt: null });
  else { const n = list().filter(x => x.done).length + 1; passed(m, n); store.patch(id, { done: true, doneAt: Date.now() }); }
}
function remove(id) {
  const m = missions.get(id); if (!m) return;
  const copy = { ...m }; delete copy.id; sel = null;
  store.del(id); toast(`‘${m.t}’ 삭제했어`, () => store.put(id, copy));
}
function seed() { const now = Date.now(); EXAMPLES.forEach((x, i) => store.put("ex" + (i + 1), { ...x, date: "", done: false, doneAt: null, createdAt: now - 2 * 864e5 + i })); }
let pT = 0;
function passed(m, n) {
  const w = W3(m.who);
  $("#pM").textContent = m.t;
  $("#pR").innerHTML = `<span>♥ ${esc(w === "both" ? "우리 사이" : names[w])} 호감도 +100</span><span>완료 ${n} / ${list().length}</span>`;
  const p = $("#passed"); p.classList.remove("on"); void p.offsetWidth; p.classList.add("on");
  clearTimeout(pT); pT = setTimeout(() => p.classList.remove("on"), 3000);
}
$("#passed").onclick = () => $("#passed").classList.remove("on");
let tT = 0, undoFn = null;
function toast(t, undo) { $("#toastT").textContent = t; undoFn = undo || null; $("#toastB").hidden = !undo; $("#toast").classList.add("on"); clearTimeout(tT); tT = setTimeout(() => $("#toast").classList.remove("on"), undo ? 6000 : 4000); }
$("#toastB").onclick = () => { if (undoFn) undoFn(); undoFn = null; $("#toast").classList.remove("on"); };

function recenter() {
  setTab("map");
  const home = () => map.flyTo({ center: START, zoom: 13.8 });
  if (!navigator.geolocation) { home(); return; }
  navigator.geolocation.getCurrentPosition(p => {
    const { latitude: la, longitude: ln } = p.coords;
    if (!inSeoul(la, ln)) { toast("지금은 서울 밖이라 서울 중심으로 갈게"); home(); return; }
    setMe(la, ln, p.coords.heading); map.flyTo({ center: LL(la, ln), zoom: Math.max(map.getZoom(), 15) });
    if (!watching) { watching = true; navigator.geolocation.watchPosition(q => { if (inSeoul(q.coords.latitude, q.coords.longitude)) setMe(q.coords.latitude, q.coords.longitude, q.coords.heading); }, () => {}, { enableHighAccuracy: true }); }
  }, () => { toast("위치 권한이 없어서 서울 중심으로 갈게"); home(); }, { enableHighAccuracy: true, timeout: 8000 });
}
let watching = false;
function setMe(la, ln, heading) {
  me = LL(la, ln);
  if (!meMk) {
    const el = document.createElement("div"); el.className = "me";
    el.innerHTML = '<svg width="26" height="30" viewBox="-12 -16 24 30" aria-hidden="true"><path d="M0 -15 L11 12 L0 6 L-11 12 Z" fill="#fff" stroke="#23263a" stroke-width="2.5" stroke-linejoin="round"/></svg>';
    meMk = new maplibregl.Marker({ element: el, rotationAlignment: "map" }).setLngLat(me).addTo(map);
  } else meMk.setLngLat(me);
  if (isFinite(heading) && heading !== null) meMk.setRotation(heading);
  renderRoute();
}
function setDest() { const m = sel && missions.get(sel); if (!ok(m)) { toast("먼저 미션 블립을 골라줘"); return; } window.open(dest(m), "_blank", "noopener"); }
function openList() { setTab(tab === "brief" ? "map" : "brief"); }
$("#hRe").onclick = recenter; $("#hList").onclick = openList; $("#hAdd").onclick = () => { F = {}; startPlacing("mission"); }; $("#hDest").onclick = setDest;
$("#mList").onclick = openList; $("#mAdd").onclick = () => openForm(null); $("#mDest").onclick = setDest;

/* ---------- names & homes ---------- */
let N = {};
function openNames() { N = { a: names.a, b: names.b, homeA: names.homeA, homeB: names.homeB }; reopenNames(); }
function reopenNames() { $("#nA").value = N.a; $("#nB").value = N.b; drawHomes(); $("#nOv").classList.add("on"); }
function drawHomes() {
  for (const k of ["A", "B"]) {
    const h = N["home" + k];
    $("#h" + k).innerHTML = (h ? `<b>집 위치 저장됨</b>` : `<span class="no">아직 집 위치가 없어</span>`) +
      `<button type="button" data-h="home${k}" data-m="pick">지도에서 찍기</button><button type="button" data-h="home${k}" data-m="gps">지금 위치로</button>` +
      (h ? `<button type="button" data-h="home${k}" data-m="clear" aria-label="집 위치 지우기">지우기</button>` : "");
  }
}
const keepTyped = () => { N.a = $("#nA").value.trim() || N.a; N.b = $("#nB").value.trim() || N.b; };
$("#nOv").addEventListener("click", e => {
  const b = e.target.closest("[data-h]"); if (!b) return;
  keepTyped(); const key = b.dataset.h;
  if (b.dataset.m === "clear") { N[key] = null; drawHomes(); }
  else if (b.dataset.m === "pick") { $("#nOv").classList.remove("on"); startPlacing(key); }
  else if (navigator.geolocation) {
    b.textContent = "찾는 중…";
    navigator.geolocation.getCurrentPosition(p => { N[key] = { lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5) }; drawHomes(); },
      () => { toast("위치 권한이 없어서 못 찾았어. 지도에서 찍어줘"); drawHomes(); }, { enableHighAccuracy: true, timeout: 8000 });
  }
});
$("#namesBtn").onclick = openNames;
$("#nCancel").onclick = () => $("#nOv").classList.remove("on");
$("#nForm").onsubmit = e => { e.preventDefault(); keepTyped(); $("#nOv").classList.remove("on"); store.setNames(cleanNames({ a: $("#nA").value.trim() || "재영", b: $("#nB").value.trim() || "정우", homeA: N.homeA, homeB: N.homeB })); toast("저장했어"); };

/* ---------- keyboard ---------- */
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const anyOv = document.querySelector(".ov.on");
  if (e.key === "Escape") { if (anyOv) anyOv.classList.remove("on"); else if (document.body.classList.contains("placing")) $("#plX").click(); else if (tab !== "map") setTab("map"); else select(null); return; }
  if (anyOv) return;
  const k = e.key.toLowerCase(), i = TABS.indexOf(tab);
  if (k === "q") setTab(TABS[(i + 2) % 3]); else if (k === "e") setTab(TABS[(i + 1) % 3]);
  else if (k === "r") recenter(); else if (k === "b") openList(); else if (k === "m") { F = {}; startPlacing("mission"); }
  else if (e.key === "Enter" && tab === "map") setDest();
});

/* ---------- storage: Firestore, else this device ---------- */
function setSync(c, t) { const s = $("#sync"); s.className = "sync " + c; s.textContent = t; }
function fail(e) {
  const c = String(e && e.code || "");
  if (c.includes("permission")) toast("저장 권한이 없어 — Firestore 보안 규칙(테스트 모드 기간)을 확인해줘");
  else toast("저장이 안 됐어. 인터넷 연결을 확인해줘");
}
function localStore() {
  try { const a = JSON.parse(localStorage.getItem(LKEY) || "{}"); missions = new Map((a.missions || []).filter(ok).map(m => [m.id, m])); if (a.names) names = cleanNames(a.names); } catch (e) {}
  const save = () => { try { localStorage.setItem(LKEY, JSON.stringify({ missions: list(), names })); } catch (e) {} };
  store = {
    put: (id, o) => { missions.set(id, { ...o, id }); save(); render(); },
    patch: (id, p) => { const m = missions.get(id); if (m) { missions.set(id, { ...m, ...p }); save(); render(); } },
    del: id => { missions.delete(id); save(); render(); },
    setNames: n => { names = n; save(); render(); }
  };
  setSync("warn", "이 기기에만 저장 중"); render();
}
async function init() {
  renderRail(); render();
  let fs;
  try {
    const [{ initializeApp }, F_] = await Promise.all([import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app.js`), import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-firestore.js`)]);
    fs = F_; const app = initializeApp(FB); var db = fs.getFirestore(app);
  } catch (e) { console.warn(e); localStore(); return; }
  const { collection, doc, setDoc, updateDoc, deleteDoc, onSnapshot } = fs;
  const col = collection(db, "missions");
  store = {
    put: (id, o) => setDoc(doc(col, id), o).catch(fail),
    patch: (id, p) => updateDoc(doc(col, id), p).catch(fail),
    del: id => deleteDoc(doc(col, id)).catch(fail),
    setNames: n => setDoc(doc(db, "config", "main"), n).catch(fail)
  };
  const slow = setTimeout(() => setSync("warn", "연결이 느려…"), 10000);
  onSnapshot(col, snap => {
    clearTimeout(slow);
    missions = new Map(snap.docs.map(d => [d.id, { ...d.data(), id: d.id }]));
    setSync(snap.metadata.fromCache ? "warn" : "ok", snap.metadata.fromCache ? "오프라인 · 다시 연결되면 저장돼" : "둘이 실시간 공유 중");
    render();
  }, e => { clearTimeout(slow); console.warn(e); setSync("bad", "연결 실패 — 규칙/설정 확인"); fail(e); });
  onSnapshot(doc(db, "config", "main"), s => { if (s.exists()) { names = cleanNames(s.data()); render(); } }, () => {});
}
init();
