/* ---- How to pray: a short guide at the top of the Pray tab ---- */
let prHowOn = false;
const HOW = {
  what: ["Prayer is talking with God and listening to him. The Catechism calls it “the raising of one’s mind and heart to God” (CCC 2559).",
    "You don’t need special words. God already knows you and loves you. He wants to hear from you the way a good father wants to hear from his child.",
    "Jesus prayed often. He got up early and went off alone to pray (Mark 1:35). When his friends asked him, “Lord, teach us to pray,” he gave them the Our Father (Luke 11:1-4)."],
  steps: [
    ["Pick a place and a time", "Jesus said that when you pray, you should go into your room and shut the door (Matthew 6:6). Choose one quiet spot, like a chair, and one time of day. The same place and time each day makes it a habit."],
    ["Start small", "Five minutes is enough to begin. It is better to pray five minutes every day than an hour once a month."],
    ["Begin by turning to God", "Be still for a moment. Make the Sign of the Cross, or simply say, “Lord, I am here.” Ask the Holy Spirit to help you pray."],
    ["Talk to God honestly", "Tell him what is on your heart, in your own words. If you don’t know what to say, use the four steps of ACTS below, or pray the Our Father slowly."],
    ["Listen", "Leave some quiet. Read a verse of the Bible and notice what stands out. God most often speaks through his word and through a quiet thought that brings peace."],
    ["End with thanks", "Thank God for the time. Say the Our Father or a simple “Amen.” Then carry one thought with you into your day."]
  ],
  acts: [["Adoration", "Praise God for who he is.", "“God, you are good. You are faithful. You made everything.”"],
    ["Contrition", "Tell God what you are sorry for, and ask his forgiveness.", "“I’m sorry for losing my temper today. Please forgive me.”"],
    ["Thanksgiving", "Thank him for what he has given you.", "“Thank you for my family, for this day, for my health.”"],
    ["Supplication", "Ask for what you need, and pray for other people.", "“Please help my friend who is sick. Give me patience at work.”"]],
  ways: [["quiet", "You only have a few minutes, or you are brand new", "Sit in silence with God. A bell rings when the time is up."],
    ["acts", "You want simple words to say", "Walks you through Adoration, Contrition, Thanksgiving and Supplication, then listening. 10 minutes."],
    ["lectio", "You want to hear from God in the Bible", "An old way of praying with Scripture: read one verse slowly, think about it, talk to God about it, then rest."],
    ["exam", "It’s the end of the day", "Look back over your day with God: give thanks, see where he was, say sorry, and ask for help tomorrow. From St. Ignatius of Loyola."],
    ["rosary", "You want to pray with Mary about the life of Jesus", "You pray the Our Father and Hail Mary while thinking about moments in the life of Jesus. About 20 minutes."]],
  hard: [["My mind keeps wandering", "This happens to everyone, even the saints. When you notice it, gently turn back to God. Each time you turn back, that is a prayer too. If the same worry keeps coming, pray about that worry."],
    ["I don’t know what to say", "St. Paul wrote that the Holy Spirit helps us when we don’t know how to pray (Romans 8:26). Use the Psalms or the Our Father. Or just say, “Jesus, I trust in you.”"],
    ["I don’t feel anything", "Prayer is not measured by feelings. Dry times are normal. Showing up is itself an act of love, and God sees it."],
    ["God seems silent", "Keep going. Jesus told a story to teach us to pray always and not give up (Luke 18:1). God always hears. Sometimes his answer is yes, sometimes not yet, and sometimes he has something better."],
    ["I missed a day", "Just begin again today. God is not keeping score. He is glad you came back."]]
};
function prHowCardHTML(){ return `<button class="card pr-opt adv-card" id="prHow"><div class="logo-tile" style="width:44px;height:44px;border-radius:12px">${ic("light")}</div><div style="flex:1;min-width:0"><span class="label">Start here</span><h3>How to pray</h3><p class="muted small" style="margin:2px 0 0">Six simple steps, what to say, and what to do when it’s hard.</p></div></button>`; }
function renderHow(){
  bar(); const P = a => a.map(t => `<p class="prose" style="margin:0">${esc(t)}</p>`).join("");
  view.innerHTML = `<div class="stack"><button class="btn quiet" id="howBack" style="justify-self:start;align-self:flex-start;width:auto;padding-left:14px;padding-right:14px">‹ Pray</button>
    <div class="hello"><h1>How to pray</h1><p>Simple steps to talk with God, starting today.</p></div>
    <section class="card stack"><span class="label">What prayer is</span>${P(HOW.what)}</section>
    <span class="label">Six simple steps</span>
    <section class="card stack">${HOW.steps.map((s, i) => `<div class="how-step"><span class="st-n">${i + 1}</span><div><b>${esc(s[0])}</b><p class="prose" style="margin:2px 0 0">${esc(s[1])}</p></div></div>`).join("")}</section>
    <span class="label">What to say: ACTS</span>
    <section class="card stack"><p class="prose" style="margin:0">ACTS is an easy way to remember four kinds of prayer. Take them in order.</p>${HOW.acts.map(a => `<div class="how-acts"><b>${esc(a[0])}</b><p class="prose" style="margin:2px 0 0">${esc(a[1])}</p><p class="muted" style="margin:4px 0 0;font-style:italic">${esc(a[2])}</p></div>`).join("")}
      <button class="btn primary block" data-howgo="acts">Pray ACTS now · 10 minutes</button></section>
    <span class="label">Pick a way to pray</span>
    <div class="list card" style="padding:0">${HOW.ways.map(w => `<button class="li" data-howgo="${w[0]}"><div class="txt"><span class="sub" style="margin:0 0 2px">${esc(w[1])}</span><b>${esc(PR_LIST[w[0]][0])}</b><span class="sub">${esc(w[2])}</span></div><span class="pill gold">Begin</span></button>`).join("")}</div>
    <span class="label">When it’s hard</span>
    <section class="card stack">${HOW.hard.map(h => `<details class="how-q"><summary>${esc(h[0])}</summary><p class="prose" style="margin:6px 0 0">${esc(h[1])}</p></details>`).join("")}</section>
    <section class="card stack"><span class="label">Don’t pray alone</span><p class="prose" style="margin:0">Jesus promised, “Where two or three are gathered together in my name, there am I in the midst of them” (Matthew 18:20). Pray with your spouse, your family or a friend.</p><button class="btn quiet block" id="howTog">Go to Together</button></section>
    <button class="btn primary block" data-howgo="quiet">Start with five quiet minutes</button></div>`;
  view.scrollTop = 0;
  $("#howBack").onclick = () => { prHowOn = false; renderPray(); };
  $("#howTog").onclick = () => { prHowOn = false; tab = "tog"; render(); };
  view.querySelectorAll("[data-howgo]").forEach(b => b.onclick = () => { prHowOn = false; prSel = b.dataset.howgo; prStart(); });
}
