/* ---- St. Bridget's 12-Year Prayer: seven Our Fathers and Hail Marys a day for 12 years, with a day tracker and countdown ---- */
let prBrigOn = false;
const BRIG = {
  open: "Jesus, I want to pray the Our Father seven times, joined to the love with which you prayed it. Take each one into your heart. I offer them in honor of your holy wounds and the precious blood you shed for us.",
  parts: [
    ["The Circumcision", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the first wounds, the first pain and the first blood Jesus shed as a baby. I offer them for the sins of my youth and the youth of all people, and ask you to keep my family from serious sin."],
    ["The Agony in the Garden", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the suffering of Jesus on the Mount of Olives, when his sweat fell like drops of blood. I offer it for the sins of the heart, mine and the world’s, and ask for more love of you and of each other."],
    ["The Scourging", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the many wounds, the pain and the blood of Jesus when he was whipped. I offer them for sins of the body, and ask you to keep hearts pure."],
    ["The Crowning with Thorns", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the wounds, the pain and the blood of Jesus’ head when he was crowned with thorns. I offer them for sins of pride, and ask that your kingdom grow on earth."],
    ["The Carrying of the Cross", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the suffering of Jesus on the way to Calvary, and the wound on his shoulder from the heavy cross. I offer them for complaining against your will and every sin of the tongue, and ask for a real love of the cross."],
    ["The Crucifixion", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you your Son nailed to the cross, his wounds, his precious blood and his death. I offer them for the Church, the Holy Father, priests and religious, families, the sick and the dying, and for all people."],
    ["The Piercing of His Side", "Father in heaven, through the hands of Mary and the heart of Jesus, I offer you the blood and water that flowed from the pierced side of Jesus. I offer them for the needs of the Church and for the souls in purgatory. Precious Blood of Jesus, wash us clean. Heart of Jesus, have mercy on us."]],
  about: ["St. Bridget (Birgitta) of Sweden lived from 1303 to 1373. She was a wife, a mother of eight, and later founded a religious order. The Church made her a saint in 1391.",
    "These seven prayers walk through seven times Jesus shed his blood, from his first days to the cross. Each one is an Our Father and a Hail Mary with a short offering.",
    "The Bible doesn’t say anything about this devotion. Tradition has said that praying it every day for 12 years honors each drop of blood Jesus shed for us.",
    "Many printed copies add promises of special rewards. The Church never approved those promises and warned against them in 1954, so pray these out of love and thanks to Jesus, not for a reward. Ask humbly, open to his will."]
};
const brigDays = () => { S.brig = S.brig || {}; S.brig.d = S.brig.d || []; return S.brig.d; };
const brigD = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const brigN = (a, b) => Math.round((brigD(b) - brigD(a)) / 864e5);
function brigEnd(start){ const d = brigD(start); d.setFullYear(d.getFullYear() + 12); return d; }
function brigStats(){
  const b = S.brig; if(!b || !b.start) return null;
  const today = todayKey(), end = brigEnd(b.start), endK = todayKey(end), days = brigDays();
  const total = brigN(b.start, endK), elapsed = Math.min(total, brigN(b.start, today) + 1), left = Math.max(0, brigN(today, endK));
  const done = days.length, missed = Math.max(0, elapsed - done - (days.includes(today) ? 0 : 1));
  let streak = 0; { const d = new Date(); if(!days.includes(today)) d.setDate(d.getDate() - 1); while(days.includes(todayKey(d))){ streak++; d.setDate(d.getDate() - 1); } }
  const y = Math.floor(left / 365.25), rest = left - Math.round(y * 365.25), mo = Math.floor(rest / 30.44), dd = Math.max(0, Math.round(rest - mo * 30.44));
  return {today, end, total, elapsed, left, done, missed, streak, prayedToday: days.includes(today), y, mo, dd};
}
function prBrigCardHTML(){ const s = brigStats();
  return `<button class="card pr-opt adv-card" id="prBrig"><div class="logo-tile" style="width:44px;height:44px;border-radius:12px">${ic("heart")}</div><div style="flex:1;min-width:0"><span class="label">12 years · 7 prayers a day</span><h3>St. Bridget’s 12‑Year Prayer</h3><p class="muted small" style="margin:2px 0 0">${s ? `${s.prayedToday ? "✓ Prayed today. " : "Not prayed yet today. "}${s.done.toLocaleString()} days prayed · ${s.y} yr ${s.mo} mo ${s.dd} days to go` : "Seven Our Fathers and Hail Marys a day, with a 12-year countdown."}</p></div></button>`; }
function renderBridget(){
  bar(); const s = brigStats(), days = brigDays();
  const prayers = `<details class="pr-prayers"><summary>Show the Our Father and Hail Mary</summary><p><b>${esc(PRAYERS.our[0])}</b><br>${esc(PRAYERS.our[1])}</p><p><b>${esc(PRAYERS.hail[0])}</b><br>${esc(PRAYERS.hail[1])}</p></details>`;
  const last = Array.from({length: 28}, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); const k = todayKey(d); return `<i class="${days.includes(k) ? "on" : S.brig && S.brig.start && k >= S.brig.start && k < s.today ? "miss" : ""}${k === (s && s.today) ? " now" : ""}" title="${k}"></i>`; }).join("");
  view.innerHTML = `<div class="stack"><button class="btn quiet" id="brBack" style="justify-self:start;align-self:flex-start;width:auto;padding-left:14px;padding-right:14px">‹ Pray</button>
    <div class="hello"><h1>St. Bridget’s 12‑Year Prayer</h1><p>Seven Our Fathers and seven Hail Marys a day, honoring the wounds of Jesus.</p></div>
    ${s ? `<section class="card stack br-count">
      <div class="br-big"><b>${s.y}</b><span>years</span><b>${s.mo}</b><span>months</span><b>${s.dd}</b><span>days</span></div>
      <p class="muted small" style="margin:0;text-align:center">to go · finishes ${s.end.toLocaleDateString(undefined, {month: "long", day: "numeric", year: "numeric"})}</p>
      <div class="br-bar" aria-label="${Math.round(s.done / s.total * 1000) / 10}% done"><i style="width:${Math.max(.4, s.done / s.total * 100)}%"></i></div>
      <div class="br-stats"><div><b>${s.done.toLocaleString()}</b><span>days prayed</span></div><div><b>${s.streak}</b><span>in a row</span></div><div><b>${(s.total - s.done).toLocaleString()}</b><span>days left</span></div></div>
      <div class="br-dots" aria-label="Last 4 weeks">${last}</div>
      ${s.missed ? `<p class="muted small" style="margin:0">${s.missed} ${s.missed === 1 ? "day" : "days"} missed so far. Just keep going today.</p>` : ""}</section>`
    : `<section class="card stack"><p class="prose" style="margin:0">Pray these seven prayers once a day. The app keeps count and counts down your 12 years.</p>
      <button class="btn primary block" id="brStart">Start my 12 years today</button>
      <label class="muted small" style="display:grid;gap:6px">Already started? Pick your first day. The days before today count as prayed.<input type="date" id="brWhen" max="${todayKey()}" style="font:inherit;padding:10px;border-radius:12px;border:1px solid var(--line-2);background:var(--surface);color:var(--ink)"></label></section>`}
    <span class="label">Opening prayer</span>
    <section class="card stack"><p class="prose" style="margin:0">${esc(BRIG.open)}</p></section>
    ${BRIG.parts.map((p, i) => `<span class="label">${i + 1} · ${esc(p[0])}</span><section class="card stack"><p class="muted small" style="margin:0">Pray one Our Father and one Hail Mary, then:</p><p class="prose" style="margin:0">${esc(p[1])}</p>${i === 0 ? prayers : ""}</section>`).join("")}
    ${s ? `<button class="btn primary block" id="brDone" ${s.prayedToday ? "disabled" : ""}>${s.prayedToday ? "✓ Prayed today" : "I prayed all seven today"}</button>` : ""}
    <section class="card stack"><span class="label">About this prayer</span>${BRIG.about.map(t => `<p class="prose" style="margin:0">${esc(t)}</p>`).join("")}</section>
    ${s ? `<details class="how-q card" style="padding:12px 16px"><summary>Change my start date</summary><div class="stack" style="margin-top:10px"><p class="muted small" style="margin:0">Days between your first day and today count as prayed.</p><input type="date" id="brWhen" value="${S.brig.start}" max="${todayKey()}" style="font:inherit;padding:10px;border-radius:12px;border:1px solid var(--line-2);background:var(--surface);color:var(--ink)"><button class="btn quiet block" id="brSet">Save start date</button>${s.prayedToday ? `<button class="btn quiet block" id="brUndo">Undo today</button>` : ""}<button class="btn quiet block" id="brReset">Start over from today</button></div></details>` : ""}
  </div>`;
  view.scrollTop = 0;
  $("#brBack").onclick = () => { prBrigOn = false; renderPray(); };
  // an earlier first day: the days before today count as prayed (they were prayed before the app kept count)
  const start = k => { const keep = (S.brig && S.brig.d || []).filter(x => x >= k), t = todayKey(), d = brigD(k);
    while(todayKey(d) < t){ const x = todayKey(d); if(!keep.includes(x)) keep.push(x); d.setDate(d.getDate() + 1); }
    S.brig = {start: k, d: keep.sort()}; save(); renderBridget(); };
  const st = $("#brStart"); if(st) st.onclick = () => start(todayKey());
  const wh = $("#brWhen"); if(wh && !s) wh.onchange = () => { if(wh.value && wh.value <= todayKey()) start(wh.value); };
  const se = $("#brSet"); if(se) se.onclick = () => { if(wh.value && wh.value <= todayKey()) start(wh.value); };
  const rs = $("#brReset"); if(rs) rs.onclick = () => { if(rs.dataset.sure){ S.brig = {start: todayKey(), d: []}; save(); renderBridget(); } else { rs.dataset.sure = 1; rs.textContent = "Tap again to clear your count and start over"; } };
  const un = $("#brUndo"); if(un) un.onclick = () => { S.brig.d = days.filter(x => x !== todayKey()); save(); renderBridget(); };
  const dn = $("#brDone"); if(dn) dn.onclick = () => { if(!days.includes(todayKey())){ days.push(todayKey()); days.sort(); } save();
    const line = completeDay() ? " Today counts on your streak too." : ""; renderBridget(); toast("Amen. Day " + days.length.toLocaleString() + " of your 12 years." + line); };
}
