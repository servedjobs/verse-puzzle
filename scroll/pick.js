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
  story: {t: "These things happened to real people long ago, and they were written down for us. God has not changed. The way he dealt with them shows how he deals with us.",
    me: ["Which person or moment in this chapter is most like your life right now?", "What does this chapter show you about God that you need to remember this week?", "What is one thing you will do differently because of it?"],
    us: ["Which moment in this chapter is most like something we are going through?", "What does this show us about God that our marriage needs right now?", "What is one thing we will do differently this week because of it?"]},
  gospel: {t: "Jesus is alive, and he is the same today as he was in this chapter. What he said to the people in front of him, he says to us. What he did for them shows what he is willing to do for us.",
    me: ["Which words or actions of Jesus here speak most to where you are right now?", "What does this show you about how Jesus sees you?", "If you took Jesus at his word here, what would change in your week?"],
    us: ["Which words or actions of Jesus here speak most to our marriage right now?", "How would Jesus want us to treat each other after reading this?", "If we took him at his word here, what would change in our home this week?"]},
  psalm: {t: "The Psalms are prayers. People have prayed them for about three thousand years, in joy, fear, anger and thanks. Whatever you feel today, there is a psalm that gives you words for it.",
    me: ["Which line says something you feel right now?", "What does this psalm help you believe about God when life is like this?", "Pick one line to pray each day this week. Which one?"],
    us: ["Which line says something each of us feels right now?", "Which line would we want to pray over each other?", "Pick one line to pray together each day this week. Which one?"]},
  wisdom: {t: "The wisdom books are about everyday life: words, money, work, friendship and suffering. People have not changed much, so this advice still fits.",
    me: ["Which line fits a situation you are in right now?", "Where have you learned the hard way that this is true?", "What is one thing you will do differently this week?"],
    us: ["Which line fits something we are dealing with at home right now?", "Where do we see this wisdom, or the lack of it, in how we handle our words, money or time?", "What one thing will we do differently this week?"]},
  prophet: {t: "The prophets spoke to people who had drifted from God, and to people who were suffering and needed hope. We are often both. God still warns because he loves, and still promises because he is faithful.",
    me: ["Is God warning you about something through this chapter, or comforting you? What?", "What does this show you about how God feels toward people who drift from him?", "What is he asking you to turn away from, or to hope for?"],
    us: ["Is there a warning or a comfort here for our family? What?", "Where have we drifted, and what is God inviting us back to?", "What is one thing we will turn from, or hope for, together?"]},
  letter: {t: "These letters were written to ordinary believers trying to follow Jesus in their families, jobs and churches. They were meant to be read out loud and put into practice, which is what you are doing now.",
    me: ["Which verse encourages you most right now, and why?", "Which verse challenges you most?", "What is one way you will live this out this week, at home or at work?"],
    us: ["Which verse do we most need to hear as a couple right now?", "Which verse challenges how we treat each other?", "What is one way we will live this out together this week?"]}
};
const PK_MODES = [["solo", "Just me"], ["couple", "Us two"], ["group", "Group"]];
const pkSeg = () => { const m = stS().mode; return `<div class="segctl" role="group" aria-label="Who is studying" style="grid-template-columns:repeat(3,1fr)">${PK_MODES.map(x => `<button data-pkm="${x[0]}" class="${m === x[0] ? "on" : ""}">${x[1]}</button>`).join("")}</div>`; };
function pkGenre(book){ for(const [g, L] of PK_GENRE) if(L.includes(book)) return g; const i = BOOK_ORDER.indexOf(book); return i > BOOK_ORDER.indexOf("Acts") ? "letter" : "story"; }
const pkScene = id => SCENES.find(s => s.id === id);
const pkKey = () => PK.kind === "story" ? "s:" + PK.id : "c:" + PK.book + ":" + PK.ch;
function pickCardHTML(){ const n = Object.keys(pkS().done).length;
  return `<button class="card pr-opt adv-card" id="prPick"><div class="logo-tile" style="width:44px;height:44px;border-radius:12px">${ic("search")}</div><div style="flex:1;min-width:0"><span class="label">Any time</span><h3>Pick your own Bible study</h3><p class="muted small" style="margin:2px 0 0">Listen to a Bible story or read any chapter, then talk about what it means for your life.${n ? ` ${n} done.` : ""}</p></div></button>`; }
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
    view.innerHTML = `<div class="stack">${back}<div class="hello"><h1>Pick your own study</h1><p>Choose a story to listen to, or any chapter. Then talk about what it means for your life today.</p></div>
      <span class="label">Who is studying?</span>${pkSeg()}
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
    view.querySelectorAll("[data-pkm]").forEach(b => b.onclick = () => { stS().mode = b.dataset.pkm; save(); renderPick(true); });
    view.querySelectorAll("[data-pkt]").forEach(b => b.onclick = () => { PK.test = b.dataset.pkt; renderPick(true); });
    view.querySelectorAll("[data-pks]").forEach(b => b.onclick = () => pickStory(b.dataset.pks));
    $("#pkBook").onchange = e => { PK.pb = e.target.value; renderPick(true); };
    view.querySelectorAll("[data-pkc]").forEach(b => b.onclick = () => pickChapter(PK.pb, +b.dataset.pkc));
    return;
  }
  const story = PK.kind === "story", s = story ? pkScene(PK.id) : null, book = story ? s.r[0] : PK.book, ch = story ? s.r[1] : PK.ch;
  const C = trChapter(book, ch), k = trCur(), done = !!st.done[pkKey()];
  if(ONL[k] && C.offline && typeof ensureChapter === "function" && PK.need !== pkKey()){ PK.need = pkKey(); ensureChapter(k, book, ch).then(ok => { if(ok && PK.on && PK.view === "study" && tab === "tog") renderPick(true); }); }
  const note = (CHN[book] && CHN[book][ch - 1]) || "", mode = stS().mode, D = story ? PICK_Q[s.id] : PK_GQ[pkGenre(book)], qs = mode === "couple" ? D.us : D.me;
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
    ${!story && note ? `<span class="label">2 · What it says</span><section class="card stack"><p class="prose" style="margin:0">${esc(note)}</p></section>` : ""}
    <span class="label">${!story && note ? 3 : 2} · Why this matters today</span>
    <section class="card stack"><p class="prose" style="margin:0">${esc(D.t)}</p></section>
    <span class="label">${!story && note ? 4 : 3} · Talk about it</span>
    ${pkSeg()}
    <section class="card stack"><ol class="st-ol pk-q">${qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol><p class="muted small" style="margin:0">${mode === "couple" ? "Take turns going first. Listen all the way through before you answer." : mode === "group" ? "Go around the circle. Everyone answers each one, and it is fine to pass." : "Think it over, or write your answers down."}</p></section>
    <span class="label">${!story && note ? 5 : 4} · Pray</span>
    <section class="card stack"><p class="prose" style="margin:0">${mode === "couple" ? "Hold hands. Each of you thank God for one thing you heard, then pray out loud for what the other one shared." : mode === "group" ? "Each person thank God for one thing they heard. Then pray for the person on your left." : "Thank God for one thing you heard. Tell him the one thing you want to do about it, and ask for his help."}</p><p class="prose st-pray" style="margin:0">Lord, thank you for your word. Help ${mode === "solo" ? "me remember what I heard today and live it" : "us remember what we heard today and live it"} this week. Amen.</p></section>
    <button class="btn primary block" id="pkDone">${done ? "Done. Pick another" : mode === "solo" ? "Amen. I did this study" : "Amen. We did this study"}</button></div>`;
  view.scrollTop = keep ? y : 0;
  $("#pkBack").onclick = pickClose;
  view.querySelectorAll("[data-pkm]").forEach(b => b.onclick = () => { stS().mode = b.dataset.pkm; save(); renderPick(true); });
  const pl = $("#pkPlay"); if(pl) pl.onclick = () => openWatch(s);
  if(story && !WN) wLoad().then(() => { if(PK.on && PK.view === "study" && PK.kind === "story" && tab === "tog") renderPick(true); });
  const sy = $("#pkSay"); if(sy) sy.onclick = () => { if(PK.say){ pkQuiet(); return renderPick(true); }
    try{ const u = new SpeechSynthesisUtterance(C.verses.join(" ")); const vv = typeof vsVoice === "function" ? vsVoice() : null; if(vv){ u.voice = vv; u.lang = vv.lang; } u.rate = 0.92; u.onend = u.onerror = () => { PK.say = false; const b = $("#pkSay"); if(b) b.textContent = "Listen to the chapter"; }; speechSynthesis.cancel(); speechSynthesis.speak(u); PK.say = true; sy.textContent = "Stop"; }catch(e){} };
  $("#pkDone").onclick = () => { pkQuiet(); if(!done){ st.done[pkKey()] = Date.now(); const first = completeDay(); save(); toast(first ? "Study done. That counts as your day." : "Study done."); } PK.view = "home"; renderPick(); };
}
