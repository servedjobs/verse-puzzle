/* ---- Bible study for couples: 36 weeks, 6 areas, run in person on one phone ---- */
const STU = {on: false, view: "home", a: 0, w: 0, plan: null, i: 0, left: 0, per: 0, tm: null, paused: false, note: ""};
const ST_MODES = [["solo", "Just me"], ["couple", "The two of us"], ["group", "A group of couples"]];
const ST_COL = ["#B45309","#6B4FA3","#2f7d4f","#2F6FED","#B4234F","#0E7C86","#8A5A22","#475569"];
function stS(){ if(!S.study) S.study = {mode: "couple", names: {solo: [S.name || ""], couple: [S.name || "", ""], group: [S.name || "", "", "", ""]}, done: {}, acts: {}}; return S.study; }
const stKey = (a, w) => a + "-" + w;
const stDone = (a, w) => !!stS().done[stKey(a, w)];
function stNext(){ for(let a = 0; a < STUDY.length; a++) for(let w = 0; w < 6; w++) if(!stDone(a, w)) return {a, w}; return null; }
function stNames(){ const st = stS(), n = (st.names[st.mode] || []).map(x => String(x || "").trim()).filter(Boolean); return n.length ? n : st.mode === "solo" ? ["You"] : st.mode === "couple" ? ["Spouse 1", "Spouse 2"] : ["Person 1", "Person 2", "Person 3"]; }
const stChip = (n, i) => `<span class="st-av" style="background:${ST_COL[i % ST_COL.length]}">${esc((n || "?").slice(0, 1).toUpperCase())}</span>`;
function stVerse(W){ // the week's verse in the chosen Bible; the study's KJV text while it loads or if it can't
  const k = trCur(), B = TRX[k] && TRX[k][W.book], vs = B && B[W.ch - 1];
  if(vs){ const t = vs.slice(W.v1 - 1, W.v2).join(" ").replace(/^[֐-׿]+\s+[A-Z]+\.\s*/, "").trim(); if(t) return {t, tr: TR[k] ? TR[k].name : ""}; }
  if(ONL[k] && typeof ensureChapter === "function") ensureChapter(k, W.book, W.ch).then(ok => { if(ok && STU.on && tab === "tog") renderStudy(true); });
  else if(!TRX[k]) loadTr(k).then(() => { if(STU.on && tab === "tog") renderStudy(true); });
  return {t: W.kjv, tr: "King James Version"};
}
function studyCardHTML(){ const nx = stNext(), n = STUDY.reduce((s, A, a) => s + A.weeks.filter((_, w) => stDone(a, w)).length, 0);
  return `<button class="card pr-opt adv-card" id="prStudy"><div class="logo-tile" style="width:44px;height:44px;border-radius:12px">${ic("book")}</div><div style="flex:1;min-width:0"><span class="label">Bible study</span><h3>Two Become One</h3><p class="muted small" style="margin:2px 0 0">A 36-week study for couples. ${nx ? (n ? `Up next: ${esc(STUDY[nx.a].title)}, week ${nx.w + 1}.` : "Read it together, in person.") : "All 36 weeks done."}</p></div></button>`; }
function studyOpen(){ STU.on = true; STU.view = "home"; renderStudy(); }
function studyClose(){ clearInterval(STU.tm); STU.tm = null; if(STU.view === "run" || STU.view === "week"){ STU.view = STU.view === "run" ? "week" : "area"; return renderStudy(); } if(STU.view === "area"){ STU.view = "home"; return renderStudy(); } STU.on = false; renderTogether(); }
function renderStudy(keep){
  bar(); const y = view.scrollTop, st = stS(), v = STU.view;
  const back = `<button class="btn quiet" id="stBack" style="justify-self:start;align-self:flex-start;width:auto;padding-left:14px;padding-right:14px">‹ ${v === "home" ? "Together" : v === "area" ? "Bible study" : v === "week" ? esc(STUDY[STU.a].title) : "End"}</button>`;
  if(v === "home") view.innerHTML = stHome(back, st);
  if(v === "area") view.innerHTML = stArea(back, st);
  if(v === "week") view.innerHTML = stWeek(back, st);
  if(v === "run") view.innerHTML = stRun(back);
  if(v === "end") view.innerHTML = stEnd();
  view.scrollTop = keep ? y : 0;
  const b = $("#stBack"); if(b) b.onclick = studyClose;
  stBind();
}
function stHome(back, st){
  const nx = stNext(), names = st.names[st.mode];
  return `<div class="stack">${back}<div class="hello"><h1>Two Become One</h1><p>A Bible study for couples: 6 areas, 6 weeks each. Sit together and let the phone guide you, about 30 minutes a week.</p></div>
    <span class="label">Who's doing it?</span>
    <div class="st-seg" role="radiogroup">${ST_MODES.map(([k, l]) => `<button class="${st.mode === k ? "on" : ""}" data-stm="${k}" role="radio" aria-checked="${st.mode === k}">${l}</button>`).join("")}</div>
    <section class="card stack st-names">${names.map((x, i) => `<div class="st-row">${stChip(x || "?", i)}<input class="input" id="stn${i}" value="${esc(x || "")}" maxlength="20" placeholder="${st.mode === "solo" ? "Your name" : "Name"}" autocomplete="off">${st.mode === "group" && names.length > 3 ? `<button class="btn quiet sm" data-strm="${i}" aria-label="Remove">×</button>` : ""}</div>`).join("")}
      ${st.mode === "group" && names.length < 8 ? `<button class="btn quiet sm" id="stAdd" style="justify-self:start">+ Add a person</button>` : ""}
      ${st.mode === "solo" ? `<p class="muted small" style="margin:0">Do the week on your own, then ask your spouse the questions later.</p>` : st.mode === "group" ? `<p class="muted small" style="margin:0">For a small group of couples. Everyone takes turns, and couples do the actions at home.</p>` : ""}</section>
    ${nx ? `<button class="week-cta" data-stgo="${nx.a}-${nx.w}"><small>${stDone(0, 0) ? "Up next" : "Start here"}</small><b>${esc(STUDY[nx.a].weeks[nx.w].title)}</b><span>${esc(STUDY[nx.a].title)} · week ${nx.w + 1} of 6 · ${esc(STUDY[nx.a].weeks[nx.w].ref)}</span></button>` : `<section class="card"><p class="prose" style="margin:0">You finished all 36 weeks. Thanks be to God. Pick any week to do it again.</p></section>`}
    ${stThisWeek(st)}
    <span class="label">The six areas</span>
    <div class="list card" style="padding:0">${STUDY.map((A, a) => { const n = A.weeks.filter((_, w) => stDone(a, w)).length; return `<button class="li" data-sta="${a}"><div class="txt"><b>${a + 1}. ${esc(A.title)}</b><span class="sub">${n ? n + " of 6 weeks done" : "6 weeks"}</span></div><span class="st-prog"><i style="width:${n / 6 * 100}%"></i></span></button>`; }).join("")}</div>
    <p class="muted small" style="margin:0">Built from Catholic teaching on marriage and the best-known marriage research. Verses show in your chosen Bible.</p></div>`;
}
function stThisWeek(st){ // actions from the most recent finished week, to tick off during the week
  let last = null, t = 0; Object.keys(st.done).forEach(k => { if(st.done[k] > t){ t = st.done[k]; last = k; } });
  if(!last) return ""; const [a, w] = last.split("-").map(Number), W = STUDY[a] && STUDY[a].weeks[w]; if(!W) return "";
  return `<span class="label">This week · ${esc(W.title)}</span><section class="card stack st-acts">${W.act.map((x, i) => { const id = last + "-" + i; return `<label class="st-act"><input type="checkbox" data-stact="${id}" ${st.acts[id] ? "checked" : ""}><span>${esc(x)}</span></label>`; }).join("")}</section>`;
}
function stArea(back, st){ const A = STUDY[STU.a];
  return `<div class="stack">${back}<div class="hello"><h1>${esc(A.title)}</h1><p>${esc(A.intro)}</p></div>
    <div class="list card" style="padding:0">${A.weeks.map((W, w) => `<button class="li" data-stw="${w}"><span class="st-n ${stDone(STU.a, w) ? "ok" : ""}">${stDone(STU.a, w) ? "✓" : w + 1}</span><div class="txt"><b>${esc(W.title)}</b><span class="sub">${esc(W.ref)}</span></div></button>`).join("")}</div></div>`;
}
function stWeek(back, st){ const A = STUDY[STU.a], W = A.weeks[STU.w], V = stVerse(W);
  return `<div class="stack">${back}<div class="hello"><h1>${esc(W.title)}</h1><p>${esc(A.title)} · week ${STU.w + 1} of 6${stDone(STU.a, STU.w) ? " · done" : ""}</p></div>
    <button class="btn primary block" id="stBegin">${stDone(STU.a, STU.w) ? "Do this week again" : "Begin the session"}</button><p class="muted small" style="margin:0;text-align:center">About 30 minutes. The phone walks you through each step, with a timer you can pause or skip. Tap End anytime to stop.</p>
    <section class="card"><span class="ref">${esc(W.ref)}</span><p class="st-verse">${esc(V.t)}</p><p class="muted small" style="margin:6px 0 0">${esc(V.tr)}</p></section>
    <section class="card stack"><span class="label">What it means</span>${stP(W.mean)}<span class="label">${stS().mode === "group" ? "In your marriages" : "In your marriage"}</span>${stP(W.life)}</section>
    ${W.pray ? `<section class="card stack"><span class="label">${stS().mode === "solo" ? "A prayer for you" : "A prayer for you two"}</span><p class="prose st-pray" style="margin:0">${esc(W.pray)}</p></section>` : ""}
    <section class="card stack"><span class="label">Ask each other</span><ol class="st-ol">${W.q.map(q => `<li>${esc(q)}</li>`).join("")}</ol><span class="label">This week</span><ul class="st-ul">${W.act.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
</div>`;
}
const stP = x => (Array.isArray(x) ? x : [x]).map((t, i) => `<p class="prose${i ? "" : " st-lead"}" style="margin:0">${esc(t)}</p>`).join("");
function stPlan(){
  const A = STUDY[STU.a], W = A.weeks[STU.w], N = stNames(), mode = stS().mode, solo = mode === "solo", s = [];
  const who = i => solo ? null : N[i % N.length];
  s.push({t: "Open in prayer", who: who(0), body: solo ? "Quiet your heart. Ask God to speak to you through his word." : `${N[0]} opens: ask God to be with you and to speak through his word.`, sec: 60});
  s.push({t: "Read it out loud", who: who(1), verse: true, body: solo ? "Read it slowly, twice." : "Read it slowly. Then someone else reads it again."});
  s.push({t: "What it means", body: W.mean});
  s.push({t: mode === "group" ? "In your marriages" : "In your marriage", body: W.life});
  W.q.forEach((q, k) => s.push({t: `Question ${k + 1} of ${W.q.length}`, q, sec: solo ? 120 : Math.min(60 * N.length, 360)}));
  s.push({t: "This week", acts: true, body: solo ? "Pick a day for each one. Share them with your spouse." : "Pick a day for each one. Tick them off on the Bible study page during the week."});
  [["Adoration", "Praise God for who he is."], ["Contrition", "Tell God what you're sorry for."], ["Thanksgiving", "Thank God for your spouse, by name."], ["Supplication", "Ask God for what your marriage needs this week."]]
    .forEach((p, k) => s.push({t: p[0], who: who(k), body: p[1] + (solo ? "" : " Pray out loud. Everyone says Amen."), sec: solo ? 90 : 60, pray: true}));
  s.push({t: "Listening", body: solo ? "Sit quietly. What is God saying to you?" : "Everyone sits quietly together. Listen.", sec: 60, pray: true});
  if(W.pray) s.push({t: "Closing prayer", who: who(0), closing: true, body: solo ? "Pray it slowly, out loud if you can." : mode === "group" ? "One person reads it out loud. Everyone says Amen." : "Hold hands. One of you reads it out loud. Both say Amen."});
  return s;
}
const stFmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function stLoad(){ const p = STU.plan[STU.i]; STU.per = p.sec || 0; STU.left = STU.per; STU.paused = false; clearInterval(STU.tm); STU.tm = p.sec ? setInterval(stTick, 1000) : null; }
function stTick(){
  if(tab !== "tog" || !STU.on || STU.view !== "run"){ clearInterval(STU.tm); STU.tm = null; return; }
  if(STU.paused || STU.left <= 0) return;
  STU.left--; const c = $("#stClk"); if(c) c.textContent = stFmt(STU.left);
  const a = $("#stArc"); if(a) a.style.strokeDashoffset = 276.5 * (1 - STU.left / STU.per);
  if(STU.left === 0){ try{ prBell(); }catch(e){} const d = $("#stUp"); if(d) d.hidden = false; }
}
function stRun(back){
  const A = STUDY[STU.a], W = A.weeks[STU.w], p = STU.plan[STU.i], N = stNames(), tot = STU.plan.length, solo = stS().mode === "solo";
  const wi = p.who ? Math.max(0, N.indexOf(p.who)) : -1;
  let mid = "";
  if(p.verse){ const V = stVerse(W); mid = `<section class="card"><span class="ref">${esc(W.ref)}</span><p class="st-verse">${esc(V.t)}</p></section>`; }
  if(p.q) mid = `<section class="card"><p class="st-verse" style="margin:0">${esc(p.q)}</p></section>${solo ? `<p class="muted small" style="margin:0">Think it over or write in your journal. Then ask your spouse this one later.</p>` : `<span class="label">Go around: everyone answers out loud</span><div class="st-chips">${N.map((n, k) => `<span class="st-chip">${stChip(n, k)}${esc(n)}</span>`).join("")}</div><p class="muted small" style="margin:0">The person listening only listens, then says back what they heard.</p>`}`;
  if(p.closing) mid = `<section class="card"><p class="st-verse st-pray" style="margin:0">${esc(W.pray)}</p></section>`;
  if(p.acts){ const key = stKey(STU.a, STU.w), st = stS(); mid = `<section class="card stack st-acts">${W.act.map((x, i) => `<label class="st-act"><input type="checkbox" data-stact="${key}-${i}" ${st.acts[key + "-" + i] ? "checked" : ""}><span>${esc(x)}</span></label>`).join("")}</section>`; }
  return `<div class="stack">${back}
    <div class="st-bar" aria-label="Step ${STU.i + 1} of ${tot}"><i style="width:${(STU.i + 1) / tot * 100}%"></i></div>
    <div class="hello" style="margin:0"><h1>${esc(p.t)}</h1><p>${esc(W.title)} · step ${STU.i + 1} of ${tot}</p></div>
    ${p.who && N.length > 1 ? `<p class="st-turn">${stChip(p.who, wi)}<b>${esc(p.who)}'s turn</b></p>` : ""}
    ${mid}${p.body && !p.q ? (Array.isArray(p.body) ? `<div class="stack">${stP(p.body)}</div>` : `<p class="prose" style="margin:0">${esc(p.body)}</p>`) : ""}
    ${p.sec ? `<div class="st-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" id="stArc" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="${276.5 * (1 - STU.left / STU.per)}"/></svg><div><span id="stClk">${stFmt(STU.left)}</span><small>${p.q ? "to talk" : p.pray ? "to pray" : "quiet"}</small></div></div><p class="muted small" id="stUp" hidden style="text-align:center;margin:0">Time's up. Finish your thought, then tap Next.</p>` : ""}
    <div class="row-btns">${STU.i ? `<button class="btn quiet" id="stPrev" style="flex:1">Back</button>` : ""}${p.sec ? `<button class="btn quiet" id="stPause" style="flex:1">${STU.paused ? "Resume" : "Pause"}</button>` : ""}<button class="btn primary" id="stNext" style="flex:2">${STU.i === tot - 1 ? "Amen. Finish" : "Next"}</button></div></div>`;
}
function stEnd(){ const W = STUDY[STU.a].weeks[STU.w], nx = stNext();
  return `<div class="stack"><div class="hello" style="margin-top:20px"><h1>Amen.</h1><p>${esc(W.title)} is done. ${stS().mode === "solo" ? "Your day counts on your streak." : "Today counts on your streak."}</p></div>
    <section class="card stack"><span class="label">This week</span>${W.act.map(x => `<p class="prose" style="margin:0">• ${esc(x)}</p>`).join("")}<p class="muted small" style="margin:0">Tick them off on the Bible study page as you do them.</p></section>
    ${nx ? `<p class="muted small" style="margin:0">Next time: ${esc(STUDY[nx.a].weeks[nx.w].title)} (${esc(STUDY[nx.a].title)}).</p>` : ""}
    <button class="btn primary block" id="stHome">Back to the study</button></div>`;
}
function stBind(){
  const st = stS();
  view.querySelectorAll("[data-stm]").forEach(b => b.onclick = () => { st.mode = b.dataset.stm; save(); renderStudy(true); });
  (st.names[st.mode] || []).forEach((_, i) => { const el = $("#stn" + i); if(el) el.oninput = () => { st.names[st.mode][i] = el.value.slice(0, 20); save(); const av = el.previousElementSibling; if(av) av.textContent = (el.value.trim()[0] || "?").toUpperCase(); }; });
  view.querySelectorAll("[data-strm]").forEach(b => b.onclick = () => { st.names.group.splice(+b.dataset.strm, 1); save(); renderStudy(true); });
  const ad = $("#stAdd"); if(ad) ad.onclick = () => { st.names.group.push(""); save(); renderStudy(true); };
  view.querySelectorAll("[data-sta]").forEach(b => b.onclick = () => { STU.a = +b.dataset.sta; STU.view = "area"; renderStudy(); });
  view.querySelectorAll("[data-stw]").forEach(b => b.onclick = () => { STU.w = +b.dataset.stw; STU.view = "week"; renderStudy(); });
  view.querySelectorAll("[data-stgo]").forEach(b => b.onclick = () => { const [a, w] = b.dataset.stgo.split("-").map(Number); STU.a = a; STU.w = w; STU.view = "week"; renderStudy(); });
  view.querySelectorAll("[data-stact]").forEach(c => c.onchange = () => { if(c.checked) st.acts[c.dataset.stact] = Date.now(); else delete st.acts[c.dataset.stact]; save(); });
  const bg = $("#stBegin"); if(bg) bg.onclick = () => { STU.plan = stPlan(); STU.i = 0; stLoad(); STU.view = "run"; try{ if(navigator.wakeLock) navigator.wakeLock.request("screen").catch(() => {}); }catch(e){} renderStudy(); };
  const pv = $("#stPrev"); if(pv) pv.onclick = () => { STU.i--; stLoad(); renderStudy(); };
  const pa = $("#stPause"); if(pa) pa.onclick = () => { STU.paused = !STU.paused; renderStudy(true); };
  const nx = $("#stNext"); if(nx) nx.onclick = () => {
    if(STU.i >= STU.plan.length - 1){ clearInterval(STU.tm); STU.tm = null; st.done[stKey(STU.a, STU.w)] = Date.now(); save(); try{ completeDay(); }catch(e){} STU.view = "end"; return renderStudy(); }
    STU.i++; stLoad(); renderStudy(); };
  const hm = $("#stHome"); if(hm) hm.onclick = () => { STU.view = "home"; renderStudy(); };
}
