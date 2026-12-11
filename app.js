// SEOUL mission map — 재영 & 정우
const FB = { apiKey: "AIzaSyCRLVEeunu1oi7sXp1a7WnUe1E1I-knP3I", projectId: "seoul-mission-50791", authDomain: "seoul-mission-50791.firebaseapp.com" };
const FBV = "10.12.2";

/* ---------- map constants (must match the tiles) ---------- */
const W = 1256, H = 1089, K = 3300, C = 0.7927154119254235, LON0 = 126.74, LAT1 = 37.735;
const toU = (lat, lng) => [(lng - LON0) * C * K, (LAT1 - lat) * K];
const toLL = (x, y) => [LAT1 - y / K, x / (C * K) + LON0];
const LL = (lat, lng) => { const [x, y] = toU(lat, lng); return L.latLng(-y, x); };
const fromLL = ll => toLL(ll.lng, -ll.lat);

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

let names = { a: "재영", b: "정우" };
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
const map = L.map("map", {
  crs: L.CRS.Simple, zoomControl: false, attributionControl: false, minZoom: -0.5, maxZoom: 4.5,
  zoomSnap: 0.25, zoomDelta: 0.5, wheelPxPerZoomLevel: 100, doubleClickZoom: false,
  maxBounds: [[-H - 150, -150], [150, W + 150]], maxBoundsViscosity: 0.8, tap: true
});
L.tileLayer("tiles/{z}/{x}/{y}.jpg", { minZoom: -0.5, maxZoom: 4.5, minNativeZoom: 0, maxNativeZoom: 3, bounds: [[-H, 0], [0, W]], noWrap: true, keepBuffer: 3 }).addTo(map);
const START = LL(37.552, 126.998);
map.setView(START, 2);

fetch("labels.json").then(r => r.json()).then(ls => {
  for (const [k, t, x, y] of ls) L.marker(L.latLng(-y, x), { interactive: false, keyboard: false, icon: L.divIcon({ className: "", html: `<div class="lbl ${k}">${esc(t)}</div>`, iconSize: [0, 0] }) }).addTo(map);
}).catch(() => {});
function zoomCls() { map.getContainer().classList.toggle("zlo", map.getZoom() < 1.5); }
map.on("zoomend", zoomCls); zoomCls();

const markers = new Map();
const routeG = L.layerGroup().addTo(map);
let meMk = null;

function renderMarkers() {
  const vis = list().filter(m => !catF || m.cat === catF);
  const ids = new Set(vis.map(m => m.id));
  for (const [id, mk] of markers) if (!ids.has(id)) { mk.remove(); markers.delete(id); }
  for (const m of vis) {
    const w = W3(m.who);
    const html = `<div class="blip ${m.done ? "b-done" : "b-" + w}">${m.done ? "✓" : initial(w)}</div>`;
    const key = html + m.lat + "," + m.lng;
    let mk = markers.get(m.id);
    if (!mk) {
      mk = L.marker(LL(m.lat, m.lng), { title: m.t, riseOnHover: true, icon: L.divIcon({ className: "", html, iconSize: [32, 32], iconAnchor: [16, 16] }) }).addTo(map);
      mk.on("click", () => select(m.id, false));
      mk._k = key; markers.set(m.id, mk);
    } else if (mk._k !== key) {
      mk.setLatLng(LL(m.lat, m.lng)); mk.setIcon(L.divIcon({ className: "", html, iconSize: [32, 32], iconAnchor: [16, 16] })); mk._k = key;
    }
    mk.options.title = m.t;
    const el = mk.getElement(); if (el) el.classList.toggle("sel", sel === m.id);
    mk.setZIndexOffset(sel === m.id ? 1000 : m.done ? -100 : 0);
  }
}
function renderRoute() {
  routeG.clearLayers();
  const m = sel && missions.get(sel);
  if (!ok(m) || !me || m.done) return;
  const pts = [me, LL(m.lat, m.lng)];
  L.polyline(pts, { color: "#b278ff", opacity: .45, weight: 13, lineCap: "round", interactive: false }).addTo(routeG);
  L.polyline(pts, { color: "#fff", weight: 4.5, lineCap: "round", interactive: false }).addTo(routeG);
}

/* ---------- select & card ---------- */
function select(id, fly = true) {
  sel = id; render();
  const m = id && missions.get(id);
  if (!ok(m)) return;
  if (innerWidth < 760) {
    const z = fly ? Math.max(map.getZoom(), 2.5) : map.getZoom();
    const c = map.unproject(map.project(LL(m.lat, m.lng), z).add([0, innerHeight * 0.18]), z);
    map.flyTo(c, z, { duration: .5 });
  } else if (fly) map.flyTo(LL(m.lat, m.lng), Math.max(map.getZoom(), 2.5), { duration: .6 });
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
L.DomEvent.disableClickPropagation($("#card")); L.DomEvent.disableScrollPropagation($("#card"));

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
  $("#rail").innerHTML = `<button type="button" class="top${catF ? "" : " on"}" data-c="" aria-label="전체 보기"><svg viewBox="-12 -16 24 30"><path d="M0 -15 L11 12 L0 6 L-11 12 Z" fill="#23263a"/></svg><span class="tip">전체</span></button>` +
    CATS.map(([c, p]) => `<button type="button" data-c="${c}" class="${catF === c ? "on" : ""}" aria-label="${c}만 보기" aria-pressed="${catF === c}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg><span class="tip">${c}</span></button>`).join("");
}
$("#rail").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; catF = b.dataset.c || null; renderRail(); render(); });
L.DomEvent.disableClickPropagation($("#rail"));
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
  $("#progIn").innerHTML = `<div class="ph"><h1>PROGRESS</h1></div>
  <div class="big"><small style="color:var(--mute)">전체 완료율</small><div style="display:flex;align-items:baseline;gap:16px;flex-wrap:wrap"><b>${pct}%</b><span class="cn" style="font-size:26px;font-weight:700;color:#ff9acb">♥ 호감도 ${(done.length * 100).toLocaleString()}</span></div><div class="bar"><i style="width:${pct}%;background:linear-gradient(90deg,var(--pink),var(--purple))"></i></div></div>
  <div class="prog">${row("a", names.a + "의 미션")}${row("b", names.b + "의 미션")}${row("both", "같이 하고 싶은 거")}</div>
  <div class="hist"><h3>MISSIONS PASSED</h3>${hist.length ? hist.map(m => `<div><span class="av" style="width:26px;height:26px;font-size:13px;background:${COL[W3(m.who)]}">${initial(W3(m.who))}</span>${esc(m.t)}<time>${m.doneAt ? new Date(m.doneAt).toLocaleDateString("ko-KR", { month: "numeric", day: "numeric" }) : ""}</time></div>`).join("") : '<div style="color:var(--mute)">아직 완료한 미션이 없어. 첫 미션 깨러 가자!</div>'}</div>`;
}

function render() {
  if (sel && !missions.has(sel)) sel = null;
  renderMarkers(); renderRoute(); renderCard(); renderHud(); renderBrief(); renderProg();
}

/* ---------- placing / adding ---------- */
let F = {};
function startPlacing() { setTab("map"); select(null); document.body.classList.add("placing"); }
function stopPlacing() { document.body.classList.remove("placing"); }
map.on("click", e => {
  if (document.body.classList.contains("placing")) { stopPlacing(); const [la, ln] = fromLL(e.latlng); if (F.reopen) { F.lat = +la.toFixed(5); F.lng = +ln.toFixed(5); F.fromPreset = false; $("#fOv").classList.add("on"); drawLoc(); } else openForm(null, [la, ln]); return; }
  if (sel) select(null);
});
map.on("contextmenu dblclick", e => { if (tab !== "map" || document.body.classList.contains("placing")) return; openForm(null, fromLL(e.latlng)); });
$("#plX").onclick = () => { stopPlacing(); if (F.reopen) $("#fOv").classList.add("on"); };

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
$("#fLoc").onclick = e => { if (e.target.id !== "fPick") return; F.t = $("#fTitle").value; F.note = $("#fNote").value; F.date = $("#fDate").value; F.place = $("#fPlace").value.trim(); $("#fOv").classList.remove("on"); startPlacing(); };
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
  map.flyTo(LL(obj.lat, obj.lng), Math.max(map.getZoom(), 2.5), { duration: .6 });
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
  if (!navigator.geolocation) { map.flyTo(START, 2); return; }
  navigator.geolocation.getCurrentPosition(p => {
    const ll = LL(p.coords.latitude, p.coords.longitude);
    if (!L.latLngBounds([[-H, 0], [0, W]]).contains(ll)) { toast("지금은 서울 밖이라 서울 중심으로 갈게"); map.flyTo(START, 2); return; }
    setMe(ll, p.coords.heading); map.flyTo(ll, Math.max(map.getZoom(), 2.75));
    if (!watching) { watching = true; navigator.geolocation.watchPosition(q => setMe(LL(q.coords.latitude, q.coords.longitude), q.coords.heading), () => {}, { enableHighAccuracy: true }); }
  }, () => { toast("위치 권한이 없어서 서울 중심으로 갈게"); map.flyTo(START, 2); }, { enableHighAccuracy: true, timeout: 8000 });
}
let watching = false;
function setMe(ll, heading) {
  me = ll;
  const html = `<div class="me" style="transform:rotate(${isFinite(heading) ? heading : 0}deg)"><svg width="26" height="30" viewBox="-12 -16 24 30"><path d="M0 -15 L11 12 L0 6 L-11 12 Z" fill="#fff" stroke="#23263a" stroke-width="2.5" stroke-linejoin="round"/></svg></div>`;
  const icon = L.divIcon({ className: "", html, iconSize: [26, 30], iconAnchor: [13, 15] });
  if (!meMk) meMk = L.marker(ll, { icon, interactive: false, zIndexOffset: 2000 }).addTo(map); else { meMk.setLatLng(ll); meMk.setIcon(icon); }
  renderRoute();
}
function setDest() { const m = sel && missions.get(sel); if (!ok(m)) { toast("먼저 미션 블립을 골라줘"); return; } window.open(dest(m), "_blank", "noopener"); }
function openList() { setTab(tab === "brief" ? "map" : "brief"); }
$("#hRe").onclick = recenter; $("#hList").onclick = openList; $("#hAdd").onclick = startPlacing; $("#hDest").onclick = setDest;
$("#mList").onclick = openList; $("#mAdd").onclick = () => openForm(null); $("#mDest").onclick = setDest;

/* ---------- names ---------- */
$("#namesBtn").onclick = () => { $("#nA").value = names.a; $("#nB").value = names.b; $("#nOv").classList.add("on"); };
$("#nCancel").onclick = () => $("#nOv").classList.remove("on");
$("#nForm").onsubmit = e => { e.preventDefault(); $("#nOv").classList.remove("on"); store.setNames({ a: $("#nA").value.trim() || "재영", b: $("#nB").value.trim() || "정우" }); };

/* ---------- keyboard ---------- */
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const anyOv = document.querySelector(".ov.on");
  if (e.key === "Escape") { if (anyOv) anyOv.classList.remove("on"); else if (document.body.classList.contains("placing")) $("#plX").click(); else if (tab !== "map") setTab("map"); else select(null); return; }
  if (anyOv) return;
  const k = e.key.toLowerCase(), i = TABS.indexOf(tab);
  if (k === "q") setTab(TABS[(i + 2) % 3]); else if (k === "e") setTab(TABS[(i + 1) % 3]);
  else if (k === "r") recenter(); else if (k === "b") openList(); else if (k === "m") startPlacing();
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
  try { const a = JSON.parse(localStorage.getItem(LKEY) || "{}"); missions = new Map((a.missions || []).filter(ok).map(m => [m.id, m])); if (a.names) names = a.names; } catch (e) {}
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
  onSnapshot(doc(db, "config", "main"), s => { if (s.exists()) { const v = s.data(); names = { a: String(v.a || "재영").slice(0, 10), b: String(v.b || "정우").slice(0, 10) }; render(); } }, () => {});
}
init();
