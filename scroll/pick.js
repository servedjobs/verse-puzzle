/* ---- Pick your own Bible study: any story card (listen first) or any chapter, then 3 questions ---- */
const PK = {on: false, view: "home", kind: null, id: null, book: null, ch: 1, test: "ot", pb: null, say: false};
const pkS = () => (S.pick = S.pick || {done: {}});
const PK_GENRE = [
  ["gospel", ["Matthew", "Mark", "Luke", "John"]],
  ["psalm", ["Psalms"]],
  ["wisdom", ["Job", "Proverbs", "Ecclesiastes", "Song of Songs", "Wisdom", "Sirach"]],
  ["prophet", ["Isaiah", "Jeremiah", "Lamentations", "Baruch", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos", "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi", "Revelation"]]
];
const PK_GQ = {
  story: ["What happened in this chapter? Tell it back in your own words.", "What does this show you about God: what he is like, or what he cares about?", "Who in this chapter are you most like right now? What is God asking of you?"],
  gospel: ["What did Jesus say or do in this chapter that stood out to you most?", "What does this show you about who Jesus is?", "If you took Jesus at his word here, what would change in your life this week?"],
  psalm: ["Which line stood out to you most? Read it out loud again.", "What is the writer feeling, and what does he believe about God?", "When have you felt like this? Turn one line into your own prayer this week."],
  wisdom: ["Which line or saying stood out to you most, and why?", "What does this chapter say a wise life looks like?", "Where do you need this wisdom right now? What is one thing you will do differently this week?"],
  prophet: ["What is God saying to his people here? Is it a warning, a promise, or both?", "What does this show you about God’s heart?", "What is God asking you to turn away from, or to hope for?"],
  letter: ["What is the main thing the writer wants these believers to know or do?", "Which verse encourages you most? Which one challenges you most?", "What is one way you can live this out this week, at home or at work?"]
};
function pkGenre(book){ for(const [g, L] of PK_GENRE) if(L.includes(book)) return g; const i = BOOK_ORDER.indexOf(book); return i > BOOK_ORDER.indexOf("Acts") ? "letter" : "story"; }
const pkScene = id => SCENES.find(s => s.id === id);
const pkKey = () => PK.kind === "story" ? "s:" + PK.id : "c:" + PK.book + ":" + PK.ch;
function pickCardHTML(){ const n = Object.keys(pkS().done).length;
  return `<button class="card pr-opt adv-card" id="prPick"><div class="logo-tile" style="width:44px;height:44px;border-radius:12px">${ic("search")}</div><div style="flex:1;min-width:0"><span class="label">Any time</span><h3>Pick your own Bible study</h3><p class="muted small" style="margin:2px 0 0">Listen to a Bible story or read any chapter, then talk through 3 questions.${n ? ` ${n} done.` : ""}</p></div></button>`; }
function pickOpen(){ PK.on = true; PK.view = "home"; renderPick(); }
function pickStory(id){ PK.on = true; PK.view = "study"; PK.kind = "story"; PK.id = id; if(tab !== "tog"){ tab = "tog"; render(); } else renderPick(); }
function pickChapter(book, ch){ PK.on = true; PK.view = "study"; PK.kind = "ch"; PK.book = book; PK.ch = ch; if(tab !== "tog"){ tab = "tog"; render(); } else renderPick(); }
function pkQuiet(){ if(PK.say){ try{ speechSynthesis.cancel(); }catch(e){} PK.say = false; } }
function pickClose(){ pkQuiet(); if(PK.view === "study"){ PK.view = "home"; return renderPick(); } PK.on = false; renderTogether(); }
function renderPick(keep){
  bar(); const y = view.scrollTop, st = pkS();
  const back = `<button class="btn quiet" id="pkBack" style="justify-self:start;align-self:flex-start;width:auto;padding-left:14px;padding-right:14px">‹ ${PK.view === "home" ? "Together" : "Pick a study"}</button>`;
  if(PK.view === "home"){
    const nt = PK.test === "nt", L = SCENES.filter(s => (BOOK_ORDER.indexOf(s.r[0]) >= OT) === nt), books = BOOK_ORDER.filter(b => BIBLE[b]);
    if(!PK.pb || !BIBLE[PK.pb]) PK.pb = "John";
    view.innerHTML = `<div class="stack">${back}<div class="hello"><h1>Pick your own study</h1><p>Choose a story to listen to, or any chapter. Then talk through three questions.</p></div>
      <button class="btn quiet block" id="pkAny">Surprise me with a story</button>
      <span class="label">Listen to a Bible story</span>
      <div class="segctl" role="group" aria-label="Testament"><button data-pkt="ot" class="${nt ? "" : "on"}">Old Testament</button><button data-pkt="nt" class="${nt ? "on" : ""}">New Testament</button></div>
      <div class="pk-grid">${L.map(s => `<button class="pk-tile" data-pks="${s.id}"><img src="scenes/${s.id}.jpg" alt="" loading="lazy"><span><b>${esc(s.title)}</b><small>${esc(s.r[0])} ${s.r[1]}${st.done["s:" + s.id] ? " · done" : ""}</small></span></button>`).join("")}</div>
      <span class="label">Or read any chapter</span>
      <section class="card stack"><select id="pkBook" class="pk-sel" aria-label="Book">${books.map(b => `<option${b === PK.pb ? " selected" : ""}>${esc(b)}</option>`).join("")}</select>
        <div class="grid-ch">${BIBLE[PK.pb].map((_, i) => `<button class="pk-ch${st.done["c:" + PK.pb + ":" + (i + 1)] ? " ok" : ""}" data-pkc="${i + 1}">${i + 1}</button>`).join("")}</div></section></div>`;
    view.scrollTop = keep ? y : 0;
    $("#pkBack").onclick = pickClose;
    $("#pkAny").onclick = () => { const left = SCENES.filter(s => !st.done["s:" + s.id]), P = left.length ? left : SCENES; pickStory(P[Math.floor(Math.random() * P.length)].id); };
    view.querySelectorAll("[data-pkt]").forEach(b => b.onclick = () => { PK.test = b.dataset.pkt; renderPick(true); });
    view.querySelectorAll("[data-pks]").forEach(b => b.onclick = () => pickStory(b.dataset.pks));
    $("#pkBook").onchange = e => { PK.pb = e.target.value; renderPick(true); };
    view.querySelectorAll("[data-pkc]").forEach(b => b.onclick = () => pickChapter(PK.pb, +b.dataset.pkc));
    return;
  }
  const story = PK.kind === "story", s = story ? pkScene(PK.id) : null, book = story ? s.r[0] : PK.book, ch = story ? s.r[1] : PK.ch;
  const C = trChapter(book, ch), k = trCur(), done = !!st.done[pkKey()];
  if(ONL[k] && C.offline && typeof ensureChapter === "function" && PK.need !== pkKey()){ PK.need = pkKey(); ensureChapter(k, book, ch).then(ok => { if(ok && PK.on && PK.view === "study" && tab === "tog") renderPick(true); }); }
  const note = (CHN[book] && CHN[book][ch - 1]) || "", qs = story ? PICK_Q[s.id] : PK_GQ[pkGenre(book)];
  const title = story ? s.title : (book === "Psalms" ? "Psalm " + C.num : book + " " + ch), mins = story && WN && WN[s.id] ? Math.max(1, Math.round(WN[s.id].dur / 60)) : 0;
  const canSay = typeof window.speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
  const text = `<div class="pk-text">${C.verses.map((t, i) => `<p><sup>${i + 1}</sup>${esc(t)}</p>`).join("")}</div><p class="muted small" style="margin:0">${esc((TR[C.tr] || {}).name || "")}</p>`;
  let first;
  if(story){ const V = scText(s);
    first = `<button class="pk-hero" id="pkPlay"><img src="scenes/${s.id}.jpg" alt=""><i><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></i><span>Listen to the story${mins ? " · " + mins + " min" : ""}</span></button>
      <section class="card"><span class="ref">${esc(V.ref)}</span><p class="st-verse">${esc(V.t)}</p><p class="muted small" style="margin:6px 0 0">${esc((TR[V.tr] || {}).name || "")}</p></section>
      <details class="card pk-more"><summary>Read all of ${esc(book === "Psalms" ? "Psalm " + C.num : book + " " + ch)}</summary>${text}</details>`;
  } else first = `<section class="card stack">${canSay ? `<button class="btn quiet block" id="pkSay">${PK.say ? "Stop" : "Listen to the chapter"}</button>` : ""}${text}</section>`;
  view.innerHTML = `<div class="stack">${back}<div class="hello"><h1>${esc(title)}</h1><p>${story ? esc(s.hook) : "Read it out loud, then talk it over."}${done ? " · done" : ""}</p></div>
    <span class="label">1 · ${story ? "Listen" : "Read"}</span>${first}
    ${note ? `<span class="label">2 · ${story ? "Where this fits" : "What it means"}</span><section class="card stack"><p class="prose" style="margin:0">${esc(note)}</p>${story ? `<p class="muted small" style="margin:0">That is all of ${esc(book)} ${ch} in one line. The story you heard is one part of it.</p>` : ""}</section>` : ""}
    <span class="label">${note ? 3 : 2} · Talk about it</span>
    <section class="card stack"><ol class="st-ol pk-q">${qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol><p class="muted small" style="margin:0">With others: take turns, and everyone answers each one. On your own: think it over or write it down.</p></section>
    <span class="label">${note ? 4 : 3} · Pray</span>
    <section class="card stack"><p class="prose" style="margin:0">Thank God for one thing you heard. Tell him the one thing you want to do about it. Ask for his help.</p><p class="prose st-pray" style="margin:0">Lord, thank you for your word. Help us remember what we heard today and live it this week. Amen.</p></section>
    <button class="btn primary block" id="pkDone">${done ? "Done. Pick another" : "Amen. We did this study"}</button></div>`;
  view.scrollTop = keep ? y : 0;
  $("#pkBack").onclick = pickClose;
  const pl = $("#pkPlay"); if(pl) pl.onclick = () => openWatch(s);
  if(story && !WN) wLoad().then(() => { if(PK.on && PK.view === "study" && PK.kind === "story" && tab === "tog") renderPick(true); });
  const sy = $("#pkSay"); if(sy) sy.onclick = () => { if(PK.say){ pkQuiet(); return renderPick(true); }
    try{ const u = new SpeechSynthesisUtterance(C.verses.join(" ")); const vv = typeof vsVoice === "function" ? vsVoice() : null; if(vv){ u.voice = vv; u.lang = vv.lang; } u.rate = 0.92; u.onend = u.onerror = () => { PK.say = false; const b = $("#pkSay"); if(b) b.textContent = "Listen to the chapter"; }; speechSynthesis.cancel(); speechSynthesis.speak(u); PK.say = true; sy.textContent = "Stop"; }catch(e){} };
  $("#pkDone").onclick = () => { pkQuiet(); if(!done){ st.done[pkKey()] = Date.now(); const first = completeDay(); save(); toast(first ? "Study done. That counts as your day." : "Study done."); } PK.view = "home"; renderPick(); };
}
