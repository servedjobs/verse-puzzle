/* ---------- SCENES (swipe through the Bible in pictures) ---------- */
const SCENES = __SCENES__;
let scn = null;
function scG(s){ return IDX[s.r[0] + ":" + s.r[1] + ":" + s.r[2]]; }
function scText(s){ const out = []; let tr = null, ref = null;
  for(let v = s.r[2]; v <= s.r[3]; v++){ const g = IDX[s.r[0] + ":" + s.r[1] + ":" + v]; if(g == null) continue; const t = trV(g); out.push(t.t); if(!ref) ref = t.ref; tr = t.tr; }
  const last = s.r[3] > s.r[2] && ref ? "–" + (parseInt(trV(IDX[s.r[0] + ":" + s.r[1] + ":" + s.r[3]]).ref.split(":").pop()) || s.r[3]) : "";
  return {t: out.join(" "), ref: (ref || "") + last, tr}; }
function scOrder(){ // a fresh shuffle each time you finish the whole set, so it never feels like the same feed
  const S0 = S.scn || (S.scn = {order:[], pos:0});
  if(!S0.heard) S0.heard = [];
  if(S0.heard.length >= SCENES.length){ S0.heard = []; S0.order = []; }
  if(!S0.order.length || S0.order.length !== SCENES.length){ const a = SCENES.map((_,i) => i); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } S0.order = a; S0.pos = 0; S0.last = null; save(); }
  return S0; }
function scQueue(){ const S0 = scOrder(), hs = new Set(S0.heard), q = S0.order.filter(k => !hs.has(SCENES[k].id)); const i = q.findIndex(k => SCENES[k].id === S0.last); return i > 0 ? q.slice(i).concat(q.slice(0, i)) : q; }
function scenesCardHTML(){
  const s = SCENES[scQueue()[0] ?? 0];
  return `<button class="scn-card" id="openScenes" aria-label="Open Bible Scenes">
    <img src="scenes/${s.id}.jpg" alt="" loading="lazy">
    <span class="scn-card-txt"><span class="label">Bible Stories</span><b>Swipe through the Bible in pictures</b><span class="sub">Genesis to Revelation</span></span>
    <span class="scn-play">${ic("arrow")}</span></button>`; }
function slideHTML(k, i){ const s = SCENES[k], x = scText(s), g = scG(s);
  return `<section class="scn-slide" data-i="${i}" data-k="${k}">
    <div class="scn-art"><img class="bg" data-src="scenes/${s.id}.jpg" alt=""><img class="fg" data-src="scenes/${s.id}.jpg" alt="${esc(s.title)}"></div>
    <div class="scn-shade"></div><div class="scn-heart">${ic("heart")}</div>
    <div class="scn-info">
      <span class="scn-ref">${esc(x.ref)}${x.tr ? ` · ${esc(TR[x.tr].short)}` : ""}</span>
      <h2>${esc(s.title)}</h2>
      <div class="scn-tabs"><button class="on" data-mode="story">What happened</button><button data-mode="verse">Bible verse</button></div>
      <p class="scn-verse">${esc(s.story || x.t)}</p><span class="scn-more" hidden>Tap to read more</span>
    </div>
    <div class="scn-rail">
      <button class="scn-act scn-watch-b" data-act="sound" aria-label="Narration on or off" hidden><svg class="ico" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg><span>Sound</span></button>
      <button class="scn-act ${saved.has(g) ? "on" : ""}" data-act="save" aria-label="Save">${ic("heart")}<span>${saved.has(g) ? "Saved" : "Save"}</span></button>
      <button class="scn-act" data-act="read" aria-label="Read the chapter">${ic("book")}<span>Read</span></button>
      <button class="scn-act" data-act="share" aria-label="Share">${ic("share")}<span>Share</span></button>
    </div></section>`; }
function openScenes(){
  const S0 = scOrder();
  const ov = document.createElement("div"); ov.className = "overlay scn"; ov.id = "scenes";
  const order = scQueue();
  ov.innerHTML = `<div class="scn-top"><button class="icon-btn scn-x" id="scnClose" aria-label="Close">${ic("x")}</button><span class="scn-title">Bible Scenes</span><span class="scn-count num" id="scnCount"></span></div>
    <div class="scn-prog" id="scnProg" aria-label="Story progress"><i id="scnProgFill"></i></div>
    <div class="scn-feed" id="scnFeed">${order.map((k, i) => slideHTML(k, i)).join("")}
      <section class="scn-slide scn-end" data-i="${order.length}"><div class="scn-endbox">${ic("check","xl")}<h2>You’ve heard every scene</h2><p>Genesis to Revelation, all the way through. Start again in a new order?</p><button class="btn primary" id="scnAgain">Shuffle and start over</button><button class="btn quiet" id="scnDone">Back to the Bible</button></div></section>
    </div>
    ${S.scnCoach ? "" : `<div class="scn-coach" id="scnCoach">${ic("back")}<span>Swipe up for the next scene</span></div>`}`;
  app.appendChild(ov);
  const feed = $("#scnFeed"), cnt = $("#scnCount");
  scA = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA="); scA.play().catch(() => {});
  const soundUI = () => feed.querySelectorAll('[data-act="sound"]').forEach(b => { b.classList.toggle("off", !!S.scnMute); b.querySelector("span").textContent = S.scnMute ? "Muted" : "Sound"; });
  const narrPlay = () => { const el = feed.querySelector(".scn-slide.on"); if(!el || isNaN(+el.dataset.k) || !WN) return; const id = SCENES[+el.dataset.k].id; if(!WN[id]) return;
    if(S.scnMute){ scA.pause(); return; } scA.src = (window.PC_SV || "scenes/v/") + id + ".mp3"; scA.currentTime = 0; scA.play().catch(() => {}); cancelAnimationFrame(scR); const T = WN[id].times, pvv = el.querySelector(".scn-verse"); let last = -1;
    const tick = () => { if(!scn || !el.classList.contains("on")) return; if(el._sp && el.dataset.mode !== "verse"){ const t = scA.currentTime; let k = 0; for(let i = 0; i < T.length; i++) if(t >= T[i][0] - .05) k = i; if(k !== last && !scA.paused){ last = k; el._sp.forEach((q, i) => q.classList.toggle("cur", i === k)); const q = el._sp[k]; if(q) pvv.scrollTo({top: Math.max(0, q.offsetTop - pvv.offsetTop - 8), behavior: "smooth"}); } } scR = requestAnimationFrame(tick); }; scR = requestAnimationFrame(tick); };
  let scOff = 0; scA.onerror = () => { if(window.PC_SV && scn && /\.mp3$/.test(scA.src) && Date.now() - scOff > 60000){ scOff = Date.now(); toast("Connect to the internet to listen"); } };
  scn_narr = narrPlay;
  wLoad().then(n => { if(n && scn){ feed.querySelectorAll(".scn-slide").forEach(el => { const k = +el.dataset.k; if(!isNaN(k) && n[SCENES[k].id]) el.querySelector('[data-act="sound"]').hidden = false; }); soundUI(); narrPlay(); } });
  scn = {ov, order};
  const load = el => { if(el) el.querySelectorAll("img[data-src]").forEach(im => { im.src = im.dataset.src; im.removeAttribute("data-src"); }); };
  const refresh = scn.refresh = el => { const k = +el.dataset.k; if(isNaN(k)) return; const s = SCENES[k], x = scText(s);
    const pv = el.querySelector(".scn-verse"), nr = WN && WN[s.id] && el.dataset.mode !== "verse" && s.story; pv.classList.toggle("nar", !!nr);
    if(nr){ const sn = new Set(); pv.innerHTML = WN[s.id].lines.map(l => "<span>" + (typeof linkNames === "function" ? linkNames(esc(l), sn) : esc(l)) + "</span>").join(" "); el._sp = [...pv.children]; } else if(el.dataset.mode === "verse" || !s.story) pv.textContent = x.t; else pv.innerHTML = typeof linkNames === "function" ? linkNames(esc(s.story), new Set()) : esc(s.story);
    requestAnimationFrame(() => { el.querySelector(".scn-more").hidden = nr ? true : !(pv.scrollHeight > pv.clientHeight + 2 || pv.classList.contains("open")); }); el.querySelector(".scn-ref").textContent = x.ref + (x.tr ? " · " + TR[x.tr].short : "");
    if(ONL[trCur()] && x.tr !== trCur()) ensureChapter(trCur(), s.r[0], s.r[1]).then(ok => { if(ok && scn) refresh(el); }); };
  const heardAdd = id => { const h = S.scn.heard || (S.scn.heard = []); if(!h.includes(id)){ h.push(id); save(); } };
  const setProg = f => { const b = $("#scnProgFill"); if(b) b.style.width = (Math.max(0, Math.min(1, f)) * 100) + "%"; };
  scA.onended = () => { if(!/\/v\//.test(scA.src)) return; const el = feed.querySelector(".scn-slide.on"); if(el && !isNaN(+el.dataset.k)){ heardAdd(SCENES[+el.dataset.k].id); setProg(1); } };
  scA.ontimeupdate = () => { if(/\/v\//.test(scA.src) && scA.duration) setProg(scA.currentTime / scA.duration); };
  const pg = $("#scnProg"); let seeking = false; const seek = e => { const r = pg.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); if(scA.duration && /\/v\//.test(scA.src)){ scA.currentTime = f * scA.duration; setProg(f); } };
  pg.addEventListener("pointerdown", e => { seeking = true; pg.classList.add("on"); pg.setPointerCapture(e.pointerId); seek(e); e.stopPropagation(); });
  pg.addEventListener("click", e => e.stopPropagation());
  pg.addEventListener("pointermove", e => { if(seeking) seek(e); });
  pg.addEventListener("pointerup", () => { seeking = false; pg.classList.remove("on"); });
  let cur = -1;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if(!e.isIntersecting || e.intersectionRatio < .6) return;
    const el = e.target, i = +el.dataset.i; if(i === cur) return; cur = i;
    feed.querySelectorAll(".scn-slide.on").forEach(x => x.classList.remove("on")); el.classList.add("on");
    load(el); load(el.nextElementSibling); load(el.nextElementSibling && el.nextElementSibling.nextElementSibling); load(el.previousElementSibling);
    scA.pause(); if(i < order.length) narrPlay();
    if(i < order.length){ refresh(el); cnt.textContent = ""; S.scn.last = SCENES[order[i]].id; if(S.scnMute) heardAdd(SCENES[order[i]].id); save(); setProg(0); }
    else { cnt.textContent = ""; setProg(0); }
    if(i > 0 && $("#scnCoach")){ $("#scnCoach").remove(); S.scnCoach = true; save(); }
  }), {root: feed, threshold: [.6]});
  feed.querySelectorAll(".scn-slide").forEach(el => io.observe(el));
  scn.io = io;
  const like = (el, force) => { const k = +el.dataset.k, g = scG(SCENES[k]); if(g == null) return;
    if(force && saved.has(g)){ pop(el); return; }
    const on = toggleSave(g); const b = el.querySelector('[data-act="save"]'); b.classList.toggle("on", on); b.querySelector("span").textContent = on ? "Saved" : "Save"; if(on) pop(el); };
  const pop = el => { const h = el.querySelector(".scn-heart"); h.classList.remove("go"); void h.offsetWidth; h.classList.add("go"); try{ navigator.vibrate && navigator.vibrate(12); }catch(e){} };
  feed.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"), el = e.target.closest(".scn-slide"); if(!el || el.classList.contains("scn-end")) return;
    const s = SCENES[+el.dataset.k];
    if(scA.paused && !S.scnMute && scA.currentSrc && /\/v\//.test(scA.currentSrc) && !scA.ended && !(b && b.dataset.act === "sound")) scA.play().catch(() => {});
    if(b){ e.stopPropagation(); const a = b.dataset.act;
      if(a === "save") like(el);
      else if(a === "share") shareVerse(scG(s));
      else if(a === "sound"){ S.scnMute = !S.scnMute; save(); soundUI(); if(S.scnMute) scA.pause(); else narrPlay(); }
      else if(a === "read"){ closeScenes(true); openChapter(s.r[0], s.r[1], scG(s)); }
      return; }
    const tb = e.target.closest(".scn-tabs button"); if(tb){ el.dataset.mode = tb.dataset.mode; el.querySelectorAll(".scn-tabs button").forEach(x => x.classList.toggle("on", x === tb)); el.querySelector(".scn-verse").classList.remove("open"); el.querySelector(".scn-more").textContent = "Tap to read more"; refresh(el); return; }
    const pl = e.target.closest(".pl"); if(pl){ e.stopPropagation(); scA.pause(); openPerson(pl.dataset.p); return; }
    const vv = e.target.closest(".scn-verse, .scn-more"); if(vv && !vv.classList.contains("nar")){ const p = el.querySelector(".scn-verse"); p.classList.toggle("open"); el.querySelector(".scn-more").textContent = p.classList.contains("open") ? "Show less" : "Tap to read more"; return; }
    const now = Date.now(); if(el._t && now - el._t < 320){ el._t = 0; like(el, true); } else el._t = now; // double-tap to save, like Reels
  });
  $("#scnClose").onclick = () => closeScenes();
  $("#scnDone").onclick = () => closeScenes();
  $("#scnAgain").onclick = () => { S.scn.order = []; S.scn.heard = []; S.scn.last = null; scOrder(); closeScenes(true); openScenes(); };
}
function closeScenes(quiet){ closeWatch(); try{ scA.pause(); }catch(e){} if(!scn) return; scn.io.disconnect(); scn.ov.remove(); scn = null; if(!quiet) render(); }

/* ---- Watch: narrated story with a slow camera over the picture ---- */
let WN = null, wn = null, scA = null, scn_narr = null, scR = 0;
function wLoad(){ return WN ? Promise.resolve(WN) : fetch("scenes/narr.json").then(r => r.ok ? r.json() : null).then(j => (WN = j)).catch(() => null); }
const W_SHOTS = [[.5,.5,1.06],[.28,.38,1.4],[.72,.5,1.45],[.42,.64,1.55],[.64,.34,1.35],[.34,.56,1.5],[.6,.6,1.4],[.5,.4,1.6]];
function openWatch(s){
  wLoad().then(N => { const n = N && N[s.id]; if(!n) return; closeWatch();
    const sh = (i) => W_SHOTS[(i + (s.id.length * 3)) % W_SHOTS.length];
    const ov = document.createElement("div"); ov.className = "overlay scn-w";
    const pics = ["scenes/" + s.id + ".jpg"].concat(Array.from({length: s.x || 0}, (_, i) => "scenes/x/" + s.id + "-" + i + ".jpg"));
    ov.innerHTML = `<div class="sw-art">${pics.map((u, i) => `<img src="${u}" alt=""${i ? "" : ' class="on"'}>`).join("")}</div><div class="sw-grain"></div><div class="sw-vig"></div>
      <div class="sw-top"><button class="icon-btn" id="swX" aria-label="Close">${ic("x")}</button><span>${esc(s.title)}</span>${swPlaceHTML(s)}</div>
      <div class="sw-bar"><i id="swBar"></i></div>${swPeopleHTML(n)}<div class="sw-cap" id="swCap"></div>
      <div class="scn-rail sw-rail"><button class="scn-act" id="swPause" aria-label="Pause">${SW_PAUSE}<span>Pause</span></button><button class="scn-act ${saved.has(scG(s)) ? "on" : ""}" id="swSave" aria-label="Save">${ic("heart")}<span>${saved.has(scG(s)) ? "Saved" : "Save"}</span></button><button class="scn-act" id="swShare" aria-label="Share">${ic("share")}<span>Share</span></button><button class="scn-act" id="swSkip" aria-label="Next story">${SW_NEXT}<span>Next</span></button></div>
      <button class="sw-play" id="swPlay" aria-label="Play"><b><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></b><p>Tap to play · sound on</p></button>`;
    app.appendChild(ov);
    const arts = [...ov.querySelectorAll(".sw-art img")]; let art = arts[0], cur = 0; arts.slice(1).forEach(im => im.onerror = () => im.remove());
    const picAt = k => Math.min(arts.length - 1, Math.floor(k * arts.length / Math.max(1, T.length)));
    const cap = ov.querySelector("#swCap"), bar = ov.querySelector("#swBar");
    const tf = (x, y, z) => `scale(${z}) translate(${(.5 - x) * 100 * (z - 1) / z * 1.6}%,${(.5 - y) * 100 * (z - 1) / z * 1.6}%)`;
    const a = new Audio((window.PC_SV || "scenes/v/") + s.id + ".mp3"); const T = n.times; let shown = -1, spans = [], raf = 0;
    const frame = () => { const t = a.currentTime, dur = a.duration || n.dur || 1; bar.style.width = (t / dur * 100) + "%";
      let k = T.findIndex((_, i) => t < (T[i + 1] ? T[i + 1][0] : 1e9)); if(k < 0) k = T.length - 1;
      const pi = picAt(k); if(pi !== cur && arts[pi] && arts[pi].isConnected){ arts[cur].classList.remove("on"); cur = pi; art = arts[pi]; art.classList.add("on"); }
      const c = sh(k), pv = sh(Math.max(0, k - 1)), q = Math.min(1, Math.max(0, (t - T[k][0]) / 1.3)), e = q * q * (3 - 2 * q);
      const b = T[k + 1] ? T[k + 1][0] : dur, p = Math.min(1, Math.max(0, (t - T[k][0]) / (b - T[k][0])));
      art.style.transform = tf(pv[0] + (c[0] - pv[0]) * e, pv[1] + (c[1] - pv[1]) * e, (pv[2] + (c[2] - pv[2]) * e) * (1 + .04 * p));
      if(k !== shown && t >= T[k][0] - .15){ shown = k; cap.innerHTML = n.lines[k].split(" ").map(w => "<span>" + esc(w) + "</span>").join(" "); spans = [...cap.children]; }
      if(shown === k){ const r = Math.min(1, (t - T[k][0]) / Math.max(.5, T[k][1] - T[k][0])); spans.forEach((x, j) => x.classList.toggle("on", j < Math.ceil(r * spans.length + .01))); }
      if(a.ended){ cap.innerHTML = `<button class="btn primary" id="swNext">Next story ▶</button><button class="btn sw-ghost" id="swStudy">Bible study on this story</button><button class="btn sw-ghost" id="swAgain">Watch again</button><button class="btn sw-ghost" id="swRead">Read the chapter</button>`; bar.style.width = "100%";
        cap.querySelector("#swNext").onclick = () => watchStep(s, 1);
        cap.querySelector("#swStudy").onclick = () => { closeWatch(); closeScenes(true); pickStory(s.id); };
        cap.querySelector("#swAgain").onclick = () => { shown = -1; cap.innerHTML = ""; a.currentTime = 0; a.play(); raf = requestAnimationFrame(frame); };
        cap.querySelector("#swRead").onclick = () => { closeWatch(); closeScenes(true); openChapter(s.r[0], s.r[1], scG(s)); }; return; }
      raf = requestAnimationFrame(frame); };
    wn = {ov, a, stop: () => { cancelAnimationFrame(raf); a.pause(); }};
    art.style.transform = tf(.5, .5, 1.06);
    const go = () => a.play().then(() => { const b = ov.querySelector("#swPlay"); if(b) b.remove(); raf = requestAnimationFrame(frame); }).catch(() => { const b = ov.querySelector("#swPlay"); if(b){ b.classList.remove("load"); b.querySelector("p").textContent = "Tap to play · sound on"; } });
    // Stories stream, so say so while one is loading, and offer the words when there is no internet
    const pTxt = t => { const q = ov.querySelector("#swPlay p"); if(q) q.textContent = t; };
    if(window.PC_SV){ const pb0 = ov.querySelector("#swPlay"); pb0.classList.add("load"); pTxt("Loading the story…"); const ready = () => { pb0.classList.remove("load"); pTxt("Tap to play · sound on"); }; a.addEventListener("canplay", ready, {once: true}); }
    a.onerror = () => { cancelAnimationFrame(raf); const b = ov.querySelector("#swPlay"); if(b) b.remove();
      cap.innerHTML = `<p class="sw-off">Connect to the internet to listen. You can still read it.</p><button class="btn primary" id="swOffRead">Read the story</button><button class="btn sw-ghost" id="swRetry">Try again</button>`;
      cap.querySelector("#swOffRead").onclick = ev => { ev.stopPropagation(); cap.innerHTML = `<div class="sw-words">${n.lines.map(x => `<p>${esc(x)}</p>`).join("")}</div>`; cap.classList.add("words"); cap.scrollTop = 0; };
      cap.querySelector("#swRetry").onclick = ev => { ev.stopPropagation(); openWatch(s); }; };
    ov.querySelector("#swPlay").onclick = go; go();
    let y0 = 0; ov.addEventListener("touchstart", ev => { y0 = ev.touches[0].clientY; }, {passive: true});
    ov.addEventListener("touchend", ev => { const dy = ev.changedTouches[0].clientY - y0; if(Math.abs(dy) > 70) watchStep(s, dy < 0 ? 1 : -1); }, {passive: true});
    ov.addEventListener("click", ev => { if(ev.target.closest("#swPlay,#swX,.btn")) return; if(a.paused && !a.ended && a.currentTime > 0){ a.play(); raf = requestAnimationFrame(frame); } else if(!a.paused){ a.pause(); cancelAnimationFrame(raf); } });
    ov.querySelector("#swX").onclick = () => closeWatch();
    const pb = ov.querySelector("#swPause"), pUI = () => { const p = a.paused || a.ended; pb.innerHTML = (p ? SW_PLAY : SW_PAUSE) + `<span>${p ? "Play" : "Pause"}</span>`; pb.setAttribute("aria-label", p ? "Play" : "Pause"); };
    a.addEventListener("play", pUI); a.addEventListener("pause", pUI); a.addEventListener("ended", pUI);
    pb.onclick = ev => { ev.stopPropagation(); if(a.paused){ if(a.ended){ shown = -1; cap.innerHTML = ""; a.currentTime = 0; } a.play(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } else { a.pause(); cancelAnimationFrame(raf); } };
    ov.querySelector("#swSave").onclick = ev => { ev.stopPropagation(); const g = scG(s); if(g == null) return; const on = toggleSave(g), b = ov.querySelector("#swSave"); b.classList.toggle("on", on); b.querySelector("span").textContent = on ? "Saved" : "Save"; };
    ov.querySelector("#swShare").onclick = ev => { ev.stopPropagation(); const g = scG(s); if(g != null) shareVerse(g); };
    ov.querySelector("#swSkip").onclick = ev => { ev.stopPropagation(); watchStep(s, 1); };
    const pl = ov.querySelector("#swPlace"); if(pl) pl.onclick = ev => { ev.stopPropagation(); a.pause(); cancelAnimationFrame(raf); openBibleMap(MAPD.at[s.id], true); };
    ov.querySelectorAll("[data-swp]").forEach(b => b.onclick = ev => { ev.stopPropagation(); a.pause(); cancelAnimationFrame(raf); openPerson(b.dataset.swp); const po = document.getElementById("person"); if(po) po.style.zIndex = 70; });
  }); }
const SW_PAUSE = `<svg class="ico" viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>`;
const SW_PLAY = `<svg class="ico" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>`;
const SW_NEXT = `<svg class="ico" viewBox="0 0 24 24"><path d="M6 5.5v13l9-6.5z" fill="currentColor"/><rect x="16" y="5.5" width="2.6" height="13" rx="1" fill="currentColor"/></svg>`;
function swPlaceHTML(s){ const p = typeof MAPD !== "undefined" && MAPD.places[MAPD.at[s.id]]; if(!p) return "";
  return `<button class="sw-place" id="swPlace" aria-label="See where it happened on the map"><svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="currentColor"/></svg>${esc(p[0].replace(/ \(.*\)/, ""))}</button>`; }
function swPeopleHTML(n){ const c = {}, first = {}; (n.lines || []).join(" ").replace(P_RE, (m, nm, off) => { const id = P_ALIAS[nm]; if(PP[id]){ c[id] = (c[id] || 0) + 1; if(!(id in first)) first[id] = off; } return m; });
  const top = Object.keys(c).sort((x, y) => c[y] - c[x] || first[x] - first[y]).slice(0, 3); if(!top.length) return "";
  return `<div class="sw-ppl"><span>In this story</span>${top.map(id => `<button class="sw-pp" data-swp="${id}">${pMono(id)}<b>${esc(pName(id))}</b></button>`).join("")}</div>`; }
function watchStep(s, d){ const sl = [...document.querySelectorAll(".scn-slide")]; if(!sl.length){ if(d < 0) return; const q = scQueue().map(k => SCENES[k]).filter(x => x.id !== s.id && WN[x.id]); if(!q.length) return; closeWatch(); playStory(q[0]); return; } const i = sl.findIndex(e => SCENES[+e.dataset.k] === s); const nx = sl[i + d]; if(!nx || !WN[SCENES[+nx.dataset.k].id]) return; closeWatch(); nx.scrollIntoView(); openWatch(SCENES[+nx.dataset.k]); }
function closeWatch(){ if(!wn) return; wn.stop(); wn.ov.remove(); wn = null; }
