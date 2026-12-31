/* ---- New Daily home: "Who are you here with?", big Today's story card, Tonight together, story share picture, rating ask ---- */
const WITH = [
  ["solo", "Just me", "A Bible story and a prayer each day", "user"],
  ["spouse", "My spouse", "10 minutes together a night, on one phone", "heart"],
  ["family", "My family", "A story, one question, one prayer, kids included", "users"],
  ["group", "My Bible study or church group", "Study together and pray for each other", "users"]];
const WITH_IC = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  users: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c1-3.5 3.5-5 6-5s5 1.5 6 5M15 15.5c2.5 0 4.5 1.5 5.5 4.5"/>'};
const wIc = k => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${WITH_IC[k]}</svg>`;
const withMode = k => k === "spouse" ? "couple" : k === "solo" ? "solo" : "group";
function withSet(k){ S.with = k; if(k === "spouse" && !S.status) S.status = "couple"; const st = stS(); st.mode = withMode(k); if(S.name && !st.names[st.mode][0]) st.names[st.mode][0] = S.name; save(); }
function homeNames(){ if(S.with !== "spouse") return S.name || ""; const n = (stS().names.couple || []).map(x => String(x || "").trim()).filter(Boolean); return n.length === 2 ? n.join(" and ") : (S.name || n[0] || ""); }

function askWith(force){
  if(!force && (S.with || S.withAsked)) return;
  S.withAsked = todayKey(); save();
  const body = `<p class="muted" style="margin:0 0 14px">We’ll set up PrayerChair for you. You can change this any time.</p>
    <div class="hw-opts">${WITH.map(w => `<button class="hw-opt${S.with === w[0] ? " on" : ""}" data-with="${w[0]}"><span class="hw-ic">${wIc(w[3])}</span><span><b>${esc(w[1])}</b><small>${esc(w[2])}</small></span></button>`).join("")}</div>
    <div id="hwNames" hidden><span class="label" style="margin-top:14px;display:block">Your first names (optional)</span>
      <div class="hw-names"><input class="input" id="hwN1" maxlength="20" placeholder="Your name" autocomplete="off"><input class="input" id="hwN2" maxlength="20" placeholder="Your spouse" autocomplete="off"></div></div>
    <button class="btn primary block" id="hwGo" style="margin-top:16px" disabled>Continue</button>
    <p class="muted small" style="text-align:center;margin:10px 0 0">Free. No ads. No subscription.</p>`;
  let pick = S.with || null;
  sheet("Who are you here with?", body, (sh, close) => {
    const names = $("#hwNames", sh), go = $("#hwGo", sh), cn = stS().names.couple;
    $("#hwN1", sh).value = cn[0] || S.name || ""; $("#hwN2", sh).value = cn[1] || "";
    const show = () => { sh.querySelectorAll("[data-with]").forEach(b => b.classList.toggle("on", b.dataset.with === pick)); names.hidden = pick !== "spouse"; go.disabled = !pick; };
    sh.querySelectorAll("[data-with]").forEach(b => b.onclick = () => { pick = b.dataset.with; show(); });
    go.onclick = () => { withSet(pick);
      if(pick === "spouse"){ const st = stS(); st.names.couple = [$("#hwN1", sh).value.trim(), $("#hwN2", sh).value.trim()]; if(!S.name && st.names.couple[0]) S.name = st.names.couple[0]; save(); }
      close(); if(tab === "today") renderToday(); };
    show();
  });
}

function homeTopHTML(){
  const s = storyToday(), heard = ((S.scn && S.scn.heard) || []).includes(s.id), tg = S.with && S.with !== "solo";
  const tn = tnS(), tdone = tn.d === todayKey() && tn.done;
  const who = S.with === "spouse" ? "you two" : S.with === "family" ? "your family" : "your group";
  return `<div class="hm-story">
      <button class="hm-img" id="hmPlayImg" aria-label="Listen to ${esc(s.title)}"><img src="scenes/${s.id}.jpg" alt=""></button>
      <div class="hm-body"><span class="hm-k">TODAY’S STORY · ${esc((s.r[0] === "Psalms" ? "PSALM" : s.r[0].toUpperCase()) + " " + s.r[1])}</span>
        <b class="hm-t">${esc(s.title)}</b>
        <div class="hm-btns"><button class="hm-listen" id="hmPlay"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>${heard ? "Listen again" : "Listen · " + storyMins(s) + " min"}</button><button class="hm-share" id="hmShare">${ic("share", "sm")}Share</button></div></div></div>
    ${tg ? `<button class="hm-tog" id="hmTog"><span class="hm-tic">${wIc(S.with === "spouse" ? "heart" : "users")}</span><span style="flex:1;min-width:0"><b>${tdone ? "Done together tonight" : "Tonight together"}</b><small>${tdone ? "Tap to do it again" : `Listen, talk, pray. 10 minutes for ${who}.`}</small></span>${ic("chev", "sm")}</button>` : ""}
    <button class="linkbtn hm-who" id="hmWho">${S.with ? "Here with: " + esc((WITH.find(w => w[0] === S.with) || WITH[0])[1]) + " · change" : "Who are you here with? · set up"}</button>`;
}
function bindHomeTop(){
  const s = storyToday();
  ["#hmPlay", "#hmPlayImg"].forEach(id => { const b = $(id); if(b) b.onclick = () => { playStory(s); rateTick(); }; });
  const sh = $("#hmShare"); if(sh) sh.onclick = () => shareStoryPic(s);
  const t = $("#hmTog"); if(t) t.onclick = () => tonightOpen();
  const w = $("#hmWho"); if(w) w.onclick = () => askWith(true);
  if(S.welcomed && !S.with && !S.withAsked) setTimeout(() => { if(tab === "today" && !document.querySelector(".sheet,.overlay")) askWith(); }, 700);
}

/* ---- Tonight together: Listen → Talk (pass the phone) → Pray ---- */
const TN = {on: false, step: 0, q: 0};
const tnS = () => (S.tonight = S.tonight || {});
function tonightOpen(){ TN.on = true; TN.step = 0; TN.q = 0; renderTonight(); }
function tonightClose(){ TN.on = false; renderToday(); }
function tnPeople(){ const st = stS(); if(S.with === "spouse"){ const n = (st.names.couple || []).map(x => String(x || "").trim()); return [n[0] || "You", n[1] || "your spouse"]; }
  const n = (st.names.group || []).map(x => String(x || "").trim()).filter(Boolean); return n.length >= 2 ? n : []; }
function renderTonight(){
  const s = storyToday(), Q = (typeof PICK_Q !== "undefined" && PICK_Q[s.id]) || {t: "", us: [], me: []}, qs = Q.us && Q.us.length ? Q.us : Q.me;
  const P = tnPeople(), heard = ((S.scn && S.scn.heard) || []).includes(s.id), spouse = S.with === "spouse";
  bar({back: () => { if(TN.step > 0){ TN.step--; TN.q = 0; renderTonight(); } else tonightClose(); }, title: "Tonight together"});
  const steps = ["Listen", "Talk", "Pray"];
  const prog = `<div class="tn-prog">${steps.map((x, i) => `<span class="${i < TN.step ? "done" : i === TN.step ? "on" : ""}">${i < TN.step ? "✓ " : ""}${x}</span>`).join("")}</div><p class="muted small" style="margin:0">${TN.step + 1} of 3</p>`;
  let body;
  if(TN.step === 0){
    body = `<button class="pk-hero" id="tnPlay"><img src="scenes/${s.id}.jpg" alt=""><i><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></i><span>${heard ? "Listen again" : "Listen to " + esc(s.title)} · ${storyMins(s)} min</span></button>
      <section class="card stack"><b style="font-size:18px">${esc(s.title)}</b><p class="prose" style="margin:0">${esc(s.hook || "")}</p><p class="muted small" style="margin:0">Sit close and listen together. Then you’ll talk about it.</p></section>
      <button class="btn primary block" id="tnNext">${heard ? "Next: talk about it" : "We listened. Next: talk"}</button>`;
  } else if(TN.step === 1){
    const i = Math.min(TN.q, qs.length - 1), who = P.length ? P[i % P.length] : "", next = P.length ? P[(i + 1) % P.length] : "";
    const last = i >= qs.length - 1;
    body = `<section class="card stack tn-q">${heard ? `<span class="muted small">You listened to ${esc(s.title)}</span>` : ""}
        <span class="label">Question ${i + 1} of ${qs.length}</span>
        ${who ? `<b class="tn-who">${esc(who)}, you go first</b>` : `<b class="tn-who">${S.with === "solo" ? "Think it over" : "Go around the room"}</b>`}
        <p class="tn-big">${esc(qs[i] || "")}</p>
        <p class="muted small" style="margin:0">${who ? `Take a minute. Then let ${esc(next)} answer too.` : "Everyone answers. It’s fine to pass."}</p></section>
      ${!last ? `<section class="card flat stack"><span class="label">Next question${next ? " · " + esc(next) + " goes first" : ""}</span><p class="prose" style="margin:0">${esc(qs[i + 1])}</p></section>` : ""}
      <button class="btn primary block" id="tnNext">${last ? "Next: a short prayer together" : next ? "Pass to " + esc(next) : "Next question"}</button>`;
  } else {
    const pr = spouse ? `Lord, thank you for ${esc(s.title === "" ? "your word" : "this story")} and for each other. Help us remember what we heard tonight and live it this week. Teach us to love each other the way you love us. Amen.`
      : `Lord, thank you for your word and for the people beside us. Help us remember what we heard tonight and live it this week. Amen.`;
    body = `<section class="card stack"><span class="label">Pray together</span>
        <p class="prose" style="margin:0">${spouse ? "Hold hands. Each of you thank God for one thing you heard, then pray for what the other one shared." : "Each person thanks God for one thing they heard. Then pray for the person next to you."}</p>
        <p class="prose st-pray" style="margin:0;font-style:italic">${pr}</p></section>
      <button class="btn primary block" id="tnDone">Amen. We did it tonight</button>`;
  }
  view.innerHTML = `<div class="stack">${prog}${body}</div>`; view.scrollTop = 0;
  const pl = $("#tnPlay"); if(pl) pl.onclick = () => playStory(s);
  const nx = $("#tnNext"); if(nx) nx.onclick = () => { if(TN.step === 1 && TN.q < qs.length - 1){ TN.q++; } else { TN.step++; TN.q = 0; } renderTonight(); };
  const dn = $("#tnDone"); if(dn) dn.onclick = () => { const t = tnS(); t.d = todayKey(); t.done = true; t.n = (t.n || 0) + 1; const first = completeDay(); save();
    toast(first ? "Done together. That counts as your day." : "Done together tonight.", "flame"); TN.on = false; renderToday(); rateTick(true); };
}

/* ---- Share a story picture ---- */
async function shareStoryPic(s){
  const V = scText(s), short = clip(V.t, 180);
  try{
    try{ await Promise.all(["700 40px Inter", "600 40px Inter", "600 40px 'Source Serif 4'"].map(f => document.fonts.load(f))); }catch(e){}
    const W = 1080, H = 1350, P = 80, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#1F1A14"; x.fillRect(0, 0, W, H);
    const img = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "scenes/" + s.id + ".jpg"; });
    const ih = 640;
    if(img){ const r = Math.max(W / img.width, ih / img.height), w = img.width * r, h = img.height * r; x.save(); x.filter = "grayscale(1) contrast(1.05)"; x.drawImage(img, (W - w) / 2, (ih - h) * .15, w, h); x.restore(); }
    const g = x.createLinearGradient(0, ih - 220, 0, ih); g.addColorStop(0, "rgba(31,26,20,0)"); g.addColorStop(1, "rgba(31,26,20,1)"); x.fillStyle = g; x.fillRect(0, ih - 220, W, 220);
    let y = ih + 40;
    x.font = "700 30px Inter"; x.fillStyle = "#F6BE62"; x.fillText(s.title.toUpperCase(), P, y); y += 70;
    x.font = "600 50px 'Source Serif 4'"; x.fillStyle = "#fff"; const L = wrapLines(x, "“" + short + "”", W - P * 2).slice(0, 7); L.forEach(l => { x.fillText(l, P, y); y += 66; });
    y += 14; x.font = "600 32px Inter"; x.fillStyle = "#F6BE62"; x.fillText(V.ref, P, y);
    x.fillStyle = "#F2A20C"; x.beginPath(); x.roundRect ? x.roundRect(P, H - 140, W - P * 2, 80, 40) : x.rect(P, H - 140, W - P * 2, 80); x.fill();
    x.font = "700 30px Inter"; x.fillStyle = "#1F1A14"; const ft = "Hear the whole story free at prayerchair.app", fw = x.measureText(ft).width; x.fillText(ft, (W - fw) / 2, H - 89);
    const ok = await shareImage(c.toDataURL("image/png"), `${s.title} · hear the whole story free at prayerchair.app`);
    if(ok) return;
  }catch(e){}
  shareText(`“${short}”\n${V.ref}\n\nHear the whole story of ${s.title} free in PrayerChair: https://prayerchair.app`);
}

/* ---- Ask for a rating, gently, after a few good moments ---- */
function rateTick(big){
  const R = S.rate = S.rate || {n: 0}; R.n += big ? 2 : 1; save();
  if(R.done || R.n < 4 || (R.ask && daysBetween(R.ask, todayKey()) < 20) || (R.asks || 0) >= 2) return;
  setTimeout(() => { if(document.querySelector(".sheet,.overlay")) return;
    R.ask = todayKey(); R.asks = (R.asks || 0) + 1; save();
    sheet("Enjoying PrayerChair?", `<p class="prose" style="margin:0 0 14px">A quick rating helps other people find the Bible stories. It takes ten seconds.</p>
      <button class="btn primary block" id="rtYes">Yes, rate PrayerChair</button><button class="btn quiet block" id="rtNo" style="margin-top:8px">Not now</button>`, (sh, close) => {
      $("#rtYes", sh).onclick = () => { R.done = true; save(); close();
        const and = CAP && CAP.getPlatform && CAP.getPlatform() === "android";
        const url = and ? "https://play.google.com/store/apps/details?id=com.vandelaylabs.prayerchair" : "https://apps.apple.com/app/id6833072608?action=write-review";
        try{ window.open(url, "_blank"); }catch(e){ location.href = url; } };
      $("#rtNo", sh).onclick = close; });
  }, big ? 900 : 4000);
}
