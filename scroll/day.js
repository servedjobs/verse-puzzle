/* ---- One theme a day: the story leads and the verse, meaning, prayer and step come from it. On a holy day the holy day's scripture stays and the story is picked to fit.
   Same story for everyone on the same date. DAY_ORDER = the dated cartoon list first (from Dec 26 2026), then every other story in Bible order. New stories only ever go on the end. ---- */
const DAY_START = "2026-12-26";
const HOLY_STORY = {christmas_eve:["joseph-dream","nativity"], christmas:["shepherds"], holy_family:["temple-boy"], mary_mother_of_god:["shepherds"], epiphany:["magi"], baptism_of_lord:["baptism"], ash_wednesday:["nineveh"], annunciation:["annunciation"],
  palm_sunday:["palm-sunday"], holy_thursday:["foot-washing"], good_friday:["darkness-cross"], holy_saturday:["dead-christ"], easter:["empty-tomb"], divine_mercy:["thomas"], ascension:["ascension"], pentecost:["pentecost"], trinity_sunday:["great-commission","baptism"],
  corpus_christi:["last-supper"], assumption:["visitation"], all_saints:["sermon"], all_souls:["lazarus"], christ_the_king:["thief-cross"], immaculate_conception:["annunciation"], thanksgiving_us:["ten-lepers","leper"]};
const scById = id => SCENES.find(s => s.id === id);
function storyFor(d){
  const h = holyDayFor(d), pick = h && (HOLY_STORY[h] || []).map(scById).find(Boolean); if(pick) return pick;
  const n = daysBetween(DAY_START, todayKey(d)), L = DAY_ORDER.length; return scById(DAY_ORDER[((n % L) + L) % L]) || SCENES[0];
}
function storyDay(d){ // the verse of the day, taken from the day's story; same shape verseOfDay returns
  const s = storyFor(d), X = DAYX[s.id]; if(!X) return null;
  const [b, c] = s.r, vs = X[0].length ? X[0] : Array.from({length: s.r[3] - s.r[2] + 1}, (_, i) => s.r[2] + i);
  const gs = vs.map(v => IDX[b + ":" + c + ":" + v]).filter(g => g != null); if(!gs.length) return null;
  const T = gs.map(trV), nums = T.map(t => String(t.ref).split(":").pop()), run = vs.every((v, i) => !i || v === vs[i-1] + 1);
  const ref = T[0].ref + (T.length > 1 ? (run ? "–" + nums[nums.length-1].split(/[–-]/).pop() : ", " + nums.slice(1).join(", ")) : "");
  const ps = String(s.story || "").trim().split(/\n\s*\n/); let i = ps.findIndex(p => /^What does this mean/.test(p)); if(i < 0) i = ps.length - 1;
  const p2 = ps.slice(i).filter(p => !/^That is why this story/.test(p)).join(" ").replace(/^What does this mean[^?]*\?\s*/, "");
  return {ref, text: T.map(t => t.t).join(" "), g: gs[0], season: seasonFor(d), story: s, r: {p1: (PICK_Q[s.id] || {}).t || s.hook, p2: p2.charAt(0).toUpperCase() + p2.slice(1), sources: null, prayer: {title: X[1], text: X[2]}, couple: X[4], single_male: X[3], single_female: X[3]}};
}

/* "Psalm 23", using the chosen Bible's own psalm number */
function srLbl(s){ return s.r[0] === "Psalms" ? "Psalm " + vsCh("Psalms", s.r[1]) : s.r[0] + " " + s.r[1]; }
