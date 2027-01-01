# PrayerChair Cartoon Stories

ONE 30-second cartoon a day, made for that day's Daily story in the app: 3 clips of 10 seconds.
The story for each date is in `stories.json` ("day"), starting 2026-12-26 and following the 150 stories in order.
Made in Erik's Gemini (Videos, Veo) on his free daily allowance of 3 clips. Each night the job makes the NEXT day's video.
Format: **vertical 9:16 (Portrait)**. Clips are saved on Erik's Mac in `~/Downloads/PrayerChair Cartoons/` as `<story-id>-NN.mp4`.

## Style line (start every prompt with this, word for word)

3D animated family film, cinematic and warm, reverent tone, soft painterly lighting, vertical 9:16 framing, natural ancient Middle East setting, consistent characters, gentle orchestral score, no text or captions on screen.

## Characters (paste the description of everyone who is in the shot)

- **Jesus**: man in his early 30s, shoulder-length wavy dark brown hair, short dark beard, warm brown eyes, kind face, cream-white robe with a light blue sash over one shoulder, sandals.
- **Peter**: strong fisherman in his 40s, short curly black-and-grey hair, full black-and-grey beard, brown wool tunic with rope belt.
- **Disciples (group)**: men in plain brown, tan and grey tunics, some with head cloths; one is a young beardless man (John).
- **Adam**: young man about 25, olive skin, short dark curly hair, short dark beard, kind brown eyes, strong build, modestly covered by leaves.
- **Eve**: young woman about 22, olive skin, long dark wavy hair to her waist, warm brown eyes, gentle smile, wearing a simple long dress woven of green leaves. (Gemini refuses "covered by her long hair and leaves".)
- **Cain**: man about 30, olive skin, thick black hair tied back, heavy black beard, deep-set dark eyes, broad shoulders, rough brown wool tunic with a leather belt, a farmer's dusty hands.
- **Abel**: man about 26, olive skin, short wavy light-brown hair, short light-brown beard, gentle hazel eyes, slim build, cream wool tunic with a sheepskin over one shoulder, holding a wooden shepherd's staff.
- **Noah**: old man, weathered olive skin, long white-grey hair and a long white-grey beard, kind deep-set brown eyes, tall and strong, undyed wool robe with a dark brown cloak and a rope belt, holding a wooden walking staff.
- **Noah's wife**: old woman, olive skin, long grey hair under a cream head-cloth, kind brown eyes, deep-red wool robe.
- **Noah's sons**: grown men, olive skin, dark beards, brown, grey and tan wool tunics.
- **Sons' wives**: young women, olive skin, dark hair under blue, green and tan head-cloths, long wool robes.
- New characters: write their description the first time they appear in `shots/<id>.json` under `"cast"`, and reuse it word for word in every shot.

## Content rules (from Erik, always)

- State what the Bible says; never "Christians believe". Where the Bible is silent: "The Bible doesn't say exactly, but tradition has said…"
- Spoken lines follow Scripture closely, in plain modern English.
- Respectful and reverent: no gore (the Passion is shown with restraint), no humor at holy moments.

## Files

- `stories.json`: the 150 stories, in production order.
- `shots/<id>.json`: the 3 shot prompts for a story (one 10-second moment each: setup, the key moment, the outcome) (`"done"` true once its clip is saved).
- `progress.json`: the next story and shot to make, plus a log of each day's run.

## Matching the Bible (Erik, 12/26: the first video "didn't match the Bible and jumps around")

- Each daily video tells ONE passage of 2-5 verses (the heart of that day's story), exactly in order: nothing added, nothing skipped inside the passage, no invented scenes or lines.
- It is ONE continuous scene: clip 1 is made new, then clips 2 and 3 are made with Gemini's **Extend** on the previous clip, so the camera and characters carry on with no jumps.
- Every spoken word is quoted from the passage in the King James Version (public domain), either by the person speaking it in the Bible or by a calm narrator voice. Nobody says anything the verses don't say.
- God the Father is never shown as a person. Show His word through light, wind or a voice, as the text describes.
- Before saving a clip, compare it with the verses. If it shows anything the passage doesn't say, or leaves out an action the passage includes, reject it and make it again.
- `shots/<id>.json` gets `"passage"` (the reference) and `"kjv"` (the exact verse text), and each shot gets `"verses"`.

## People on screen (Erik, 12/27: "Terribly boring video - we need people in the video")

- Every video must show the story's people on screen nearly the whole time: faces, emotion, actions, and their own Bible words.
- Choose a passage where people act and speak. Never choose a passage with no people (like Genesis 1 days 1-5).
- Frame it like a film: close-ups on faces when someone speaks, medium shots for action, and real movement.
- Adam and Eve are always shown modestly: framed from the shoulders up or covered by long hair and leaves.
