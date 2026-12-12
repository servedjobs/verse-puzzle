/* ---- Together tab: everything you do with other people ---- */
function togBadge(){ const t = document.querySelector('.tab[data-tab="tog"]'); if(t) t.classList.toggle("dot", (COM.unread || 0) > 0 || (typeof mpMyTurn === "function" && mpMyTurn().length > 0)); }
function togPlay(kind){ tab = "play"; TV.kind = kind; S.pane = "tv"; save(); render(); }
function togTurns(kind){ const me = S.mp && S.mp.id; if(!me) return 0;
  return TV.games.filter(g => g.kind === kind && g.status === "active" && g.turn === me).length + TV.groups.filter(g => grpKind(g.kind) === kind && g.status === "active" && !grpPlayed(g, me)).length; }
function renderTogether(keep){
  if(STU.on) return renderStudy(keep);
  if(PK.on) return renderPick(keep);
  if(COM.on){ if(!COM.tm) comStart(); return renderCom(keep); }
  bar(); const y = view.scrollTop;
  const row = (k, sub) => { const n = togTurns(k); return `<button class="li" data-togp="${k}"><div class="txt"><b>${esc(KINDS[k].title)}</b><span class="sub">${sub}</span></div>${n ? `<span class="pill gold">Your turn</span>` : `<span class="pill">Play</span>`}</button>`; };
  view.innerHTML = `<div class="stack"><div class="hello"><h1>Together</h1><p>With your spouse, your group, or your friends.</p></div>
    <span class="label">Study together</span>
    ${studyCardHTML()}
    ${pickCardHTML()}
    <span class="label">Pray for each other</span>
    ${comCardHTML()}
    <span class="label">Play together</span>
    <div class="list card" style="padding:0">${row("trivia", "Play a friend or a group of 3 to 8")}${row("wordhunt", "Same letter board for everyone")}</div>
    <button class="li card" id="togGames" style="padding:14px 16px"><div class="txt"><b>More Bible games</b><span class="sub">Daily cryptogram, crossword and verse puzzles</span></div>${ic("chev", "chev")}</button>
    <button class="btn quiet block" id="togInvite">${ic("share", "sm")} Invite a friend to PrayerChair</button></div>`;
  view.scrollTop = keep ? y : 0;
  $("#prStudy").onclick = studyOpen; $("#prPick").onclick = pickOpen; $("#prCom").onclick = comOpen; comBadge(); togBadge();
  view.querySelectorAll("[data-togp]").forEach(b => b.onclick = () => togPlay(b.dataset.togp));
  $("#togGames").onclick = () => { tab = "play"; S.pane = "vp"; render(); };
  $("#togInvite").onclick = () => shareText(INVITE);
  if(MP_ON && Date.now() - (renderTogether.t || 0) > 60000){ renderTogether.t = Date.now(); mpRefresh().then(() => { if(tab === "tog" && !STU.on && !COM.on && !PK.on) renderTogether(true); }).catch(() => {}); }
}
