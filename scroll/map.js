/* ---- Bible map: where the stories happened. Tap a pin to see its stories and play one. ---- */
let mp = null;
const MP_ERA = {ot: "Old Testament", je: "Life of Jesus", ch: "Early church"};
const mpEra = s => { const i = BOOK_ORDER.indexOf(s.r[0]); return i < BOOK_ORDER.indexOf("Matthew") ? "ot" : i < BOOK_ORDER.indexOf("Acts") ? "je" : "ch"; };
const mpV = v => MAPD.views.find(x => x.name === v);
const mpXY = (V, la, lo) => [(lo - V.lon0) / (V.lon1 - V.lon0) * V.W, (V.lat1 - la) / (V.lat1 - V.lat0) * V.H];
const MP_CROP = {land: [34.0, 36.65, 30.2, 33.6]};
function mpBox(V){ const c = MP_CROP[V.name]; if(!c) return [0, 0, V.W, V.H]; const [x0, y0] = mpXY(V, c[3], c[0]), [x1, y1] = mpXY(V, c[2], c[1]); return [x0, y0, x1 - x0, y1 - y0]; }
const mpInLand = (la, lo) => { const V = mpV("land"); return lo > V.lon0 && lo < V.lon1 && la > V.lat0 && la < V.lat1; };
function mpByPlace(){ const by = {}; SCENES.forEach(s => { const p = MAPD.at[s.id]; if(p && MAPD.places[p]) (by[p] = by[p] || []).push(s); }); return by; }
function openBibleMap(focus, above){
  if(mp) mp.ov.remove();
  const ov = document.createElement("div"); ov.className = "overlay mp"; ov.id = "bibleMap"; if(above) ov.style.zIndex = 70;
  app.appendChild(ov);
  const f = focus && MAPD.places[focus];
  mp = {ov, v: f && !mpInLand(f[1], f[2]) ? "world" : (S.mpV || "land"), z: 1, routes: true, sel: null, focus: f ? focus : null};
  mpDraw();
  if(f) requestAnimationFrame(() => { mpZoomTo(f[1], f[2], 2); mpOpenSheet(focus); });
}
function closeBibleMap(){ if(mp){ mp.ov.remove(); mp = null; } }
function mpDraw(){
  const ov = mp.ov, V = mpV(mp.v), by = mpByPlace();
  const nLand = Object.keys(by).filter(p => mpInLand(MAPD.places[p][1], MAPD.places[p][2])).reduce((a, p) => a + by[p].length, 0);
  ov.innerHTML = `<div class="deck-top"><button class="icon-btn" id="mpClose" aria-label="Close">${ic("x")}</button><div class="grow"><span class="t">Bible map</span></div></div>
    <div class="mp-seg"><div class="segctl"><button class="${mp.v === "land" ? "on" : ""}" data-v="land">Land of Jesus</button><button class="${mp.v === "world" ? "on" : ""}" data-v="world">Bible world</button></div></div>
    <div class="mp-key"><span><i class="ot"></i>Old Testament</span><span><i class="je"></i>Jesus</span><span><i class="ch"></i>Early church</span>
      <button class="mp-rt mp-bd ${S.mpB ? "on" : ""}" id="mpBd"><i></i>Today’s borders</button><button class="mp-rt ${mp.routes ? "on" : ""}" id="mpRt"><i></i>${mp.v === "land" ? "Jesus’ travels" : "Paul’s journeys"}</button></div>
    <div class="mp-wrap" id="mpWrap"><div class="mp-scroll" id="mpScroll"><div class="mp-svgbox" id="mpBox"></div></div>
      <div class="mp-zoom"><button id="mpIn" aria-label="Zoom in">+</button><button id="mpOut" aria-label="Zoom out">−</button></div>
      <p class="mp-hint">${mp.v === "land" ? "Pinch to zoom. Tap a pin to see its stories." : "Pinch to zoom. Tap “Land of Israel” to go closer."}</p></div>
    <div class="mp-sheet" id="mpSheet" hidden></div>`;
  $("#mpClose").onclick = closeBibleMap;
  ov.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { mp.v = S.mpV = b.dataset.v; save(); mp.z = 1; mp.sel = null; mpDraw(); });
  $("#mpRt").onclick = () => { mp.routes = !mp.routes; mpDraw(); };
  $("#mpBd").onclick = () => { S.mpB = !S.mpB; save(); $("#mpBd").classList.toggle("on", !!S.mpB); mpRender(); };
  $("#mpIn").onclick = () => mpZoom(mp.z * 1.6); $("#mpOut").onclick = () => mpZoom(mp.z / 1.6);
  mpGestures($("#mpScroll"));
  mpRender(by, nLand);
  if(mp.v === "world" && mp.z === 1){ const sc = $("#mpScroll"), V2 = mpV("world"); const z = Math.min(2.4, Math.max(1, sc.clientHeight / (sc.clientWidth * V2.H / V2.W) * .92)); if(z > 1.05) mpZoomTo(33.5, 34, z); }
}
function mpZoom(z, cx, cy){ const sc = $("#mpScroll"); if(!sc) return;
  const vx = cx == null ? sc.clientWidth / 2 : cx - sc.scrollLeft, vy = cy == null ? sc.clientHeight / 2 : cy - sc.scrollTop;
  mpZoomAt(z, sc.scrollLeft + vx, sc.scrollTop + vy, vx, vy); }
// keep map point (cx, cy) (in current zoomed px) under screen point (vx, vy) of the scroller
function mpZoomAt(z, cx, cy, vx, vy){ const sc = $("#mpScroll"); if(!sc) return; z = Math.max(1, Math.min(6, z));
  const r = z / mp.z; mp.z = z; mpRender(); sc.scrollLeft = cx * r - vx; sc.scrollTop = cy * r - vy; }
// two-finger pinch (live preview with a CSS scale, then redraw sharp), ctrl/trackpad wheel, and double-tap to zoom
function mpGestures(sc){
  let p = null, tap = 0, tx = 0, ty = 0;
  // one-finger (or mouse) drag pans the map in every direction, with a little glide after letting go
  let d = null, raf = 0, wasMoved = false;
  const glide = (vx, vy) => { cancelAnimationFrame(raf); const step = () => { vx *= .92; vy *= .92; if(Math.hypot(vx, vy) < .4) return; sc.scrollLeft -= vx; sc.scrollTop -= vy; raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  const dStart = (x, y) => { cancelAnimationFrame(raf); d = {x, y, sl: sc.scrollLeft, st: sc.scrollTop, lx: x, ly: y, vx: 0, vy: 0, t: performance.now(), moved: false}; };
  const dMove = (x, y) => { if(!d) return false; if(!d.moved && Math.hypot(x - d.x, y - d.y) < 6) return false; d.moved = true;
    const now = performance.now(), dt = Math.max(1, now - d.t); d.vx = (x - d.lx) / dt * 16; d.vy = (y - d.ly) / dt * 16; d.lx = x; d.ly = y; d.t = now;
    sc.scrollLeft = d.sl - (x - d.x); sc.scrollTop = d.st - (y - d.y); return true; };
  const dEnd = () => { if(d && d.moved && performance.now() - d.t < 80) glide(d.vx, d.vy); const m = !!(d && d.moved); d = null; wasMoved = m; return m; };
  sc.addEventListener("touchstart", e => { if(e.touches.length === 1) dStart(e.touches[0].clientX, e.touches[0].clientY); else d = null; }, {passive: true});
  sc.addEventListener("touchmove", e => { if(e.touches.length === 1 && dMove(e.touches[0].clientX, e.touches[0].clientY)) e.preventDefault(); }, {passive: false});
  sc.addEventListener("touchend", e => { if(!e.touches.length && dEnd()){ tap = 0; } });
  sc.addEventListener("mousedown", e => { if(e.button) return; dStart(e.clientX, e.clientY);
    const mv = ev => { if(dMove(ev.clientX, ev.clientY)) sc.classList.add("drag"); }, up = () => { sc.classList.remove("drag"); const m = dEnd(); removeEventListener("mousemove", mv); removeEventListener("mouseup", up);
      if(m) sc.addEventListener("click", ev => { ev.stopPropagation(); ev.preventDefault(); }, {capture: true, once: true}); };
    addEventListener("mousemove", mv); addEventListener("mouseup", up); });
  const T = e => [...e.touches].map(t => [t.clientX, t.clientY]);
  const dist = t => Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]);
  sc.addEventListener("touchstart", e => {
    if(e.touches.length !== 2) return; e.preventDefault();
    const t = T(e), r = sc.getBoundingClientRect(), vx = (t[0][0] + t[1][0]) / 2 - r.left, vy = (t[0][1] + t[1][1]) / 2 - r.top;
    p = {d: dist(t), vx, vy, cx: sc.scrollLeft + vx, cy: sc.scrollTop + vy, k: 1};
    const b = $("#mpBox"); b.style.transformOrigin = p.cx + "px " + p.cy + "px"; b.style.willChange = "transform"; }, {passive: false});
  sc.addEventListener("touchmove", e => {
    if(!p || e.touches.length !== 2) return; e.preventDefault();
    p.k = Math.max(1 / mp.z, Math.min(6 / mp.z, dist(T(e)) / p.d)); $("#mpBox").style.transform = "scale(" + p.k + ")"; }, {passive: false});
  const end = e => {
    if(p){ if(e.touches.length) return; const q = p, b = $("#mpBox"); p = null; b.style.transform = ""; b.style.willChange = "";
      if(Math.abs(q.k - 1) > .02) mpZoomAt(mp.z * q.k, q.cx, q.cy, q.vx, q.vy); tap = 0; return; }
    // double-tap on the map (not on a pin) zooms in there
    if(wasMoved){ wasMoved = false; tap = 0; return; }
    if(e.changedTouches.length !== 1 || e.target.closest(".mp-pin")) return;
    const c = e.changedTouches[0], now = Date.now();
    if(now - tap < 320 && Math.hypot(c.clientX - tx, c.clientY - ty) < 30){ tap = 0; e.preventDefault(); const r = sc.getBoundingClientRect(); mpZoom(mp.z * 2, sc.scrollLeft + c.clientX - r.left, sc.scrollTop + c.clientY - r.top); }
    else { tap = now; tx = c.clientX; ty = c.clientY; } };
  sc.addEventListener("touchend", end); sc.addEventListener("touchcancel", end);
  sc.addEventListener("wheel", e => { if(!e.ctrlKey) return; e.preventDefault(); const r = sc.getBoundingClientRect();
    mpZoom(mp.z * Math.exp(-e.deltaY / 120), sc.scrollLeft + e.clientX - r.left, sc.scrollTop + e.clientY - r.top); }, {passive: false});
  sc.addEventListener("dblclick", e => { if(e.target.closest(".mp-pin")) return; const r = sc.getBoundingClientRect(); mpZoom(mp.z * 2, sc.scrollLeft + e.clientX - r.left, sc.scrollTop + e.clientY - r.top); });
}
function mpZoomTo(la, lo, z){ const sc = $("#mpScroll"); if(!sc) return; const V = mpV(mp.v); mp.z = z; mpRender();
  const B = mpBox(V), [x, y] = mpXY(V, la, lo), k = sc.clientWidth * mp.z / B[2]; sc.scrollLeft = (x - B[0]) * k - sc.clientWidth / 2; sc.scrollTop = (y - B[1]) * k - sc.clientHeight / 5; }
function mpRender(by, nLand){
  by = by || mpByPlace(); const V = mpV(mp.v), box = $("#mpBox"), sc = $("#mpScroll"); if(!box) return;
  if(nLand == null) nLand = Object.keys(by).filter(p => mpInLand(MAPD.places[p][1], MAPD.places[p][2])).reduce((a, p) => a + by[p].length, 0);
  const cw = sc.clientWidth || 360, B = mpBox(V), u = B[2] / (cw * mp.z); // svg units per screen pixel
  box.style.width = (100 * mp.z) + "%";
  const P = (la, lo) => mpXY(V, la, lo), line = pts => "M" + pts.map(([lo, la]) => P(la, lo).map(n => n.toFixed(1)).join(",")).join("L");
  const water = MAPD.water.lakes.map(l => `<path class="mp-lake" d="${line(l)}Z"/>`).join("") + MAPD.water.rivers.map(r => `<path class="mp-river" d="${line(r)}" style="stroke-width:${(mp.v === "land" ? 2.2 : 1.6) * u}"/>`).join("");
  // pins: places in this view, close ones merged so they never sit on top of each other
  let pts = Object.keys(by).filter(p => mp.v === "land" ? mpInLand(MAPD.places[p][1], MAPD.places[p][2]) : !mpInLand(MAPD.places[p][1], MAPD.places[p][2]))
    .map(p => { const [x, y] = P(MAPD.places[p][1], MAPD.places[p][2]); return {ids: [p], x, y, n: by[p].length}; });
  if(mp.v === "world" && nLand){ const V2 = mpV("land"), [x, y] = P((V2.lat0 + V2.lat1) / 2 + .3, (V2.lon0 + V2.lon1) / 2); pts.push({ids: ["@land"], x, y, n: nLand, land: true}); }
  const gap = 24 * u; pts.sort((a, b) => b.n - a.n);
  const groups = []; pts.forEach(p => { const g = groups.find(g => !g.land && !p.land && Math.hypot(g.x - p.x, g.y - p.y) < gap); if(g){ g.ids.push(...p.ids); g.n += p.n; } else groups.push({...p, ids: [...p.ids]}); });
  const eraOf = ids => { const c = {}; ids.forEach(id => (by[id] || []).forEach(s => { const e = mpEra(s); c[e] = (c[e] || 0) + 1; })); return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || "ot"; };
  // labels: biggest first; skip a label that would overlap a pin or a label already placed
  const boxes = groups.map(g => { const r = (11 + Math.min(g.n, 12) * .6) * u; return [g.x - r, g.y - r, g.x + r, g.y + r]; }), hit = (b) => boxes.some(c => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
  groups.forEach(g => { const r = (11 + Math.min(g.n, 12) * .6) * u, nm = g.land ? "Land of Israel" : MAPD.places[g.ids[0]][0].replace(/ \(.*\)/, "") + (g.ids.length > 1 ? " +" + (g.ids.length - 1) : ""), w = nm.length * 6.3 * u, b = [g.x - w / 2, g.y + r + 2 * u, g.x + w / 2, g.y + r + 16 * u];
    g.nm = nm; if(!hit(b)){ g.lab = true; boxes.push(b); } });
  const pin = g => { const r = (11 + Math.min(g.n, 12) * .6) * u, name = g.nm;
    const fs = 11.5 * u, on = mp.sel && g.ids.includes(mp.sel);
    return `<g class="mp-pin ${g.land ? "land" : eraOf(g.ids)}${on ? " sel" : ""}" data-ids="${g.ids.join(",")}" transform="translate(${g.x.toFixed(1)},${g.y.toFixed(1)})">
      <circle r="${(r + 10 * u).toFixed(1)}" class="hit"/><circle r="${r.toFixed(1)}" class="dot" style="stroke-width:${2 * u}"/>
      <text class="n" y="${(4 * u).toFixed(1)}" style="font-size:${fs}">${g.n}</text>
      ${g.lab ? "" : "<!--"}<text class="lb" y="${(r + 13 * u).toFixed(1)}" style="font-size:${fs};stroke-width:${3.2 * u}">${esc(name)}</text>${g.lab ? "" : "-->"}</g>`; };
  // route
  let route = "";
  if(mp.routes){ const ids = mp.v === "land" ? MAPD.jesus : MAPD.paul, at = id => MAPD.places[id] || MAPD.stops[id];
    const xy = ids.map(id => { const p = at(id); return P(p[1], p[2]); });
    let d = "M" + xy[0].map(n => n.toFixed(1)).join(",");
    for(let i = 1; i < xy.length; i++){ const [x0, y0] = xy[i - 1], [x1, y1] = xy[i], mx = (x0 + x1) / 2 - (y1 - y0) * .08, my = (y0 + y1) / 2 + (x1 - x0) * .08; d += `Q${mx.toFixed(1)},${my.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`; }
    const stops = mp.v === "world" ? MAPD.paul.filter(id => MAPD.stops[id]).map(id => { const p = MAPD.stops[id], [x, y] = P(p[1], p[2]); return `<g class="mp-stop" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="${3.5 * u}"/><text y="${-7 * u}" style="font-size:${10.5 * u};stroke-width:${3 * u}">${p[0]}</text></g>`; }).join("") : "";
    route = `<path class="mp-route ${mp.v}" d="${d}" style="stroke-width:${2.6 * u};stroke-dasharray:${7 * u} ${6 * u}"/>${stops}`; }
  box.innerHTML = `<svg viewBox="${B.map(n => n.toFixed(1)).join(" ")}" class="mp-svg" role="img" aria-label="Map of Bible places">
    <rect width="${V.W}" height="${V.H}" class="mp-sea"/><path d="${V.land}" class="mp-land" style="stroke-width:${1.2 * u}"/>${water}${S.mpB ? mpBorders(V, B, u) : ""}${route}${groups.map(pin).join("")}</svg>`;
  box.querySelectorAll(".mp-pin").forEach(g => g.onclick = () => { const ids = g.dataset.ids.split(",");
    if(ids[0] === "@land"){ mp.v = S.mpV = "land"; save(); mp.z = 1; mpDraw(); return; }
    if(ids.length > 1 && mp.z < 5){ const sc = $("#mpScroll"), r = sc.getBoundingClientRect(), e = g.getBoundingClientRect(); mpZoom(mp.z * 2, sc.scrollLeft + e.left + e.width / 2 - r.left, sc.scrollTop + e.top + e.height / 2 - r.top); return; }
    mpOpenSheet(ids); });
}
function mpOpenSheet(ids){
  ids = [].concat(ids); const by = mpByPlace(), sh = $("#mpSheet"); if(!sh) return; mp.sel = ids[0]; mpRender(by);
  const all = ids.flatMap(id => (by[id] || []).map(s => [id, s]));
  const head = ids.length === 1 ? MAPD.places[ids[0]][0] : ids.map(id => MAPD.places[id][0].replace(/ \(.*\)/, "")).join(" · ");
  sh.innerHTML = `<div class="mp-grab"></div><div class="mp-sh-h"><div><b>${esc(head)}</b><span>${all.length} ${all.length === 1 ? "story" : "stories"}</span></div><button class="icon-btn" id="mpShX" aria-label="Close">${ic("x")}</button></div>
    <div class="mp-sh-list">${ids.map(id => `${ids.length > 1 ? `<h4>${esc(MAPD.places[id][0])}</h4>` : ""}<p class="mp-note">${esc(MAPD.places[id][3])}</p>
      ${(by[id] || []).map(s => `<button class="mp-st" data-s="${s.id}"><img src="scenes/${s.id}.jpg" alt=""><span><b>${esc(s.title)}</b><small><i class="${mpEra(s)}"></i>${esc(s.r[0])} ${s.r[1]}${typeof storyMins === "function" ? " · " + storyMins(s) + " min" : ""}</small></span><em><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></em></button>`).join("")}`).join("")}</div>`;
  sh.hidden = false;
  $("#mpShX").onclick = () => { sh.hidden = true; mp.sel = null; mpRender(); };
  sh.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { const s = SCENES.find(x => x.id === b.dataset.s); if(!s) return;
    if(mp.ov.style.zIndex === "70"){ closeBibleMap(); closeWatch(); } playStory(s); });
}

// today's borders and country names, drawn under the pins when switched on
function mpBorders(V, B, u){
  const lb = (MAPD.nations[V.name] || []).map(([n, la, lo]) => { const [x, y] = mpXY(V, la, lo);
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" style="font-size:${(V.name === "land" ? 13 : 11.5) * u};stroke-width:${3 * u}">${esc(n)}</text>`; }).join("");
  return `<g class="mp-nat"><path d="${V.borders}" style="stroke-width:${1.4 * u};stroke-dasharray:${5 * u} ${3 * u}"/>${lb}</g>`;
}
