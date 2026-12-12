/* ---- Bible tab "Explore": a big Bible stories card, then a list. Plus "Today's Bible story" on Daily ---- */
function storyToday(){ const k = todayKey(); S.scnDay = S.scnDay || {};
  if(S.scnDay.d !== k || !SCENES.find(s => s.id === S.scnDay.id)){ const q = scQueue(); S.scnDay = {d: k, id: SCENES[q.length ? q[0] : Math.floor(Math.random() * SCENES.length)].id}; save(); }
  return SCENES.find(s => s.id === S.scnDay.id); }
const storyMins = s => WN && WN[s.id] ? Math.max(1, Math.round(WN[s.id].dur / 60)) : 4;
function playStory(s){ wLoad().then(() => { S.scn = S.scn || {}; const h = S.scn.heard || (S.scn.heard = []); if(!h.includes(s.id)){ h.push(s.id); save(); } openWatch(s); }); }
function exploreHTML(){ const s = storyToday(), g = (S.vs && S.vs.g) || 0, heard = ((S.scn && S.scn.heard) || []).includes(s.id);
  const row = (id, img, t, sub) => `<button class="li ex-row" id="${id}"><img src="scenes/${img}.jpg" alt="" loading="lazy"><div class="txt"><b>${t}</b><span class="sub">${sub}</span></div>${ic("chev", "chev")}</button>`;
  return `<span class="label">Explore</span>
    <div class="ex-hero"><img src="scenes/${s.id}.jpg" alt=""><div class="ex-t"><span class="label">Bible stories</span><b>Listen to the stories of the Bible and what they mean</b><small>About 4 minutes each. Listen to one a day.</small>
      <div class="ex-btns"><button class="ex-play" id="exPlay"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>${heard ? "Play another story" : "Play today’s story"}</button><button class="ex-all" id="exAll">See all</button></div></div></div>
    <div class="list card" style="padding:0">
      ${row("openSeven", typeof VS_SC === "function" ? VS_SC(g) : "creation-light", "Verse by verse", g > 0 ? "Pick up at " + esc(trV(g).ref) : "Read the whole Bible one verse at a time")}
      ${row("openPeople", "ruth-naomi", "Bible people", "Who’s who, and how they’re connected")}
      ${row("openPeopleMap", "jacob-dream", "Who’s who map", "Family lines back to Adam")}
      ${row("openBibleMap", "jordan", "Bible map", "Where Jesus traveled and where every story happened")}
    </div>`; }
function bindExplore(){ const s = storyToday(), heard = ((S.scn && S.scn.heard) || []).includes(s.id);
  const p = $("#exPlay"); if(p) p.onclick = () => { if(heard){ const q = scQueue(); S.scnDay.id = SCENES[q.length ? q[0] : 0].id; save(); } playStory(storyToday()); };
  const a = $("#exAll"); if(a) a.onclick = openScenes;
  const m = $("#openBibleMap"); if(m) m.onclick = () => openBibleMap(); }
function storyTodayHTML(){ const s = storyToday(), heard = ((S.scn && S.scn.heard) || []).includes(s.id);
  return `<span class="label">Today’s Bible story</span>
    <button class="card ex-today" id="tdStory"><img src="scenes/${s.id}.jpg" alt=""><div class="txt"><b>${esc(s.title)}</b><span class="sub">${heard ? "You listened today · tap to hear it again" : "Listen · " + storyMins(s) + " min"}</span></div><span class="ex-dot"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span></button>`; }
function bindStoryToday(){ const b = $("#tdStory"); if(b) b.onclick = () => playStory(storyToday()); }
