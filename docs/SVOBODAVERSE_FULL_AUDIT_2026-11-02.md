# Svobodaverse full audit

2 November 2026

Prepared for Boda from the live private repository `bodalove7-rgb/svobodaverse`.
This is a source review. It is not a visit to the laptop, not a medical review, and not a rebuild.

Harmony is never broken. The job of this report is to keep what you built, name what is heavy, and say what can be repaired without throwing the house away.

---

## How your notes were sorted

Each block in the request was kept as its own instruction:

1. Do a full review and make a downloadable copy.
2. Review four connected working apps, with extra care for HeartStone and the local image generator.
3. Protect the integrity of work built with Copilot, ChatGPT, and Codex by someone who is not a programmer.
4. Say what is good, what should be kept, and what should be enhanced.
5. Say what is heavy, slow, or duplicated, especially background loading and CSS.
6. Give the next repair steps, and say what this assistant can actually do.
7. Explain what “build” means, and the pros, cons, and time of a ground-up rebuild.
8. Remember the future library plan: minerals, oils, and plants.
9. Treat the 3D HeartStone body atlas as the top unfinished feature.
10. Keep the hyphen section breaks as an organizing habit.

---

## Overall viewpoint

Svobodaverse is not a blank project and it is not a broken toy. It is a large personal study house: HeartStone in the center, First Breath and SvobodeX linked from it, and a local Image Resonance Generator that stays on the machine.

The valuable part is not the framework. The valuable part is the authored house: 450 minerals, the oil and plant room, the evidence labels, the Windows launchers, the guarded updater, and a real 3D body atlas that already knows what it must not pretend to know.

What I like most is the care. Earlier records are preserved when new ones are added. Scientific notes and traditional correspondences are labeled as different kinds of statements. The body atlas says, in its own files, that software measurements are not clinical measurements. Private journals, keys, and generated galleries were left out of Git. That is the right shape. Keep it.

What needs repair is weight and duplication, not the idea. HeartStone opens by loading almost every room’s code and style before you choose a room. The same web app also exists twice. Those two facts will make the apps feel heavier than they need to, and they make future library additions easier to get wrong if both copies are edited by hand.

I would not rebuild this from the ground up. I would lighten the front door and keep the rooms.

---

## What the repository actually contains

| Place | What it is | Size / count |
| --- | --- | --- |
| `apps/heartstone` | Hosted HeartStone, version 0.34 plus the Mineral Temple repair. The pages you click live in `public/`. | about 63 MB, 1,683 files |
| `apps/first-breath` | A short guide only. The real First Breath files live inside HeartStone and the local suite. | 1 file |
| `apps/svobodex` | Hosted Family World / astronomy prototype. | about 6.5 MB, 129 files |
| `apps/local-suite` | The Windows local suite: server, image engine, launchers, and a 0.33 web copy. | about 80 MB, 1,657 files |
| `updates/local-heartstone-034` | A guarded installer that can put hosted 0.34 onto a reviewed local 0.33 baseline. | about 2.1 MB |

Language mix: mostly JavaScript, then CSS, HTML, and some TypeScript around the hosted wrappers. HeartStone’s clickable app is a single large page with many hidden rooms, not four separate websites.

### How the four apps connect

- HeartStone is the main door. Its home page has rooms for minerals, oils, classroom, body, astronomy, image resonance, and First Breath.
- First Breath is both a HeartStone room and a small standalone client kept beside HeartStone so its links keep working.
- SvobodeX opens as its own Family World. HeartStone links out to it. The local suite can also serve a local SvobodeX that does not use online sign-in.
- Image Resonance is a HeartStone room plus a local engine. The browser does not draw the images by itself. A local renderer on the laptop does, and the pictures stay in the local data folder unless a private hosted connection is deliberately turned on.

Local suite address, from the server code: `http://127.0.0.1:4173`, this computer only.

---

## Version truth, in plain words

GitHub now holds the source. That does not mean the laptop and the hosted site are the same install.

- Hosted HeartStone source in this repo is the 0.34 line: six-sided quartz habit, pinned forearm comparison, 450 minerals, 160 oil/plant profiles, and the Mineral Temple card repair.
- The local web copy under `apps/local-suite/web` is still the reviewed 0.33 baseline, on purpose. The 0.34 laptop package is the separate updater, not a silent overwrite of that baseline.
- The original 0.34 Windows ZIP was not recovered. The updater in `updates/local-heartstone-034` is a reconstruction. Its own `START_HERE.txt` says to stop port 4173, run the apply launcher once, restart the usual suite, and hard-refresh Edge.
- If the updater stops because the baseline differs, keep the message. Do not force it.

Your memory of “150 oils and plants” matches the preserved earlier set. The 0.34 source added ten more. The live count in source and in the updater checklist is **160 aromatic materials and 160 plant-study records**, with the first 150 kept. Minerals are **450**. Future additions should start after those numbers, not by rewriting the older records.

---

## What is working and should be kept

These are not decoration. They are the integrity of the house.

1. **Numbered library growth.** Minerals arrive in batch files (`mineral_batch_06` through `mineral_batch_09e`). Oils arrive in increment files. Tests check that older identities stay put when new ones are added. This is the right way to grow the libraries.
2. **Evidence labels.** Botany and mineral records keep source names, source status, and a separation between chemistry and traditional correspondence. The home page itself says those are different kinds of statements. Keep that sentence and that habit.
3. **The body atlas’s honesty.** Ten anatomy layers already exist. 669 of 670 registered sites are retained. CV1 is withheld. Fourteen route spans stay unresolved instead of being papered over with a straight line. Forearm numbers are labeled as software checks, not clinical measurements. Do not “clean this up” by filling gaps.
4. **Lazy 3D models.** The heavy body models are not part of the first page download. A small doorway script waits until you choose 3D anatomy study, then loads the viewer and the needed layers. That part is already well built. Enhance it. Do not replace it.
5. **Local image generation.** Prompts, size, and steps are bounded. The renderer is loopback-only (`127.0.0.1:1234`). Vision review, if used, is a local Ollama model. Jobs are one at a time. Keys and galleries are not in Git.
6. **Guarded updates.** The 0.34 recovery checks a baseline, writes an allowlist, can restore, and refuses to clobber later edits. Sixteen protected anatomy files are meant to stay unchanged.
7. **Private data stayed out.** Journals, family records, databases, connection files, API keys, and model weights are excluded. No live secret key was found in the repository. Example env files are blank.
8. **Tests that mean something.** HeartStone tests cover catalogs, quartz pose, elbow and regional rigs, body continuity, and the Mineral Temple repair. Suite tests cover startup, private data, and image-job failure. The updater has its own apply/restore tests.
9. **The rooms themselves.** Classroom, Mineral Temple, Holy Oil, cosmic clock, realm journey, and the standing body are authored places. A cleaner loader should open the same rooms, not replace them with a generic dashboard.

Enhance these. Do not trade them for a newer-looking empty app.

---

## What is heavy, and what “wrong” means here

Nothing in this review says the apps are fraudulent or should be deleted. “Wrong” here means heavier than necessary, duplicated, or easy to damage while adding the next mineral.

### 1. HeartStone loads the whole house at the front door

Hosted `apps/heartstone/public/index.html` is one page, about 65 KB, with:

- **38 stylesheets**, about **568 KB** of CSS, loaded on every visit
- **133 script files**, about **8.2 MB** of JavaScript, loaded on every visit
- almost all of those scripts are ordinary blocking tags, not “load this room when opened”

The largest always-loaded files:

| File | Size | Why it matters |
| --- | ---: | --- |
| `temple_catalog_data.js` | 2.9 MB | Mineral Temple data, loaded even if you only open the body |
| `botanical_catalog_data.js` | 600 KB | Plant catalog |
| `classroom-glossaries.js` | 558 KB | Classroom text |
| `app.js` | 327 KB | Main app |
| `body-study-index-data.js` | 288 KB | Body study index, not the 3D models |
| `aroma-expansion-data.js` | 281 KB | Oil expansion |
| `realm-journey-data.js` | 253 KB | Realm text |
| `heartfield_wave_import.js` | 248 KB | Heart field data |
| `data.js` | 207 KB | Early mineral data |
| `styles.css` | 270 KB | Global style, plus 37 other style files |

The 3D model files are **not** in that 8.2 MB. Those wait. Good.

What does not wait: Mineral Temple, oils, classroom, astronomy, search, and most study rooms. Opening HeartStone to use the body still downloads the temple catalog. That is the main smoothness problem.

### 2. Room CSS is global

Feature styles for the classroom, Sri Yantra, cosmic clock, mineral temple, body, star lab, reflexology, and other rooms are all linked from the home page. You pay for rooms you may not open. Some style pairs are also duplicated (`field-lightning.css`, `workspace-comfort.css` appear again under `shared-field`).

This will not usually crash the app. It makes first load and phone use heavier, and it makes visual fixes risky because one global `styles.css` and many room files can fight each other.

### 3. The home video starts by itself

`resonance-home.js` builds a home card and starts a muted loop, `svonexus-cosmic-seal-home-muted.mp4` (about 1.7 MB), when the home view is visible. There is already a Minimize control and a reduced-motion check. The two larger films (about 5.6 MB and 5.4 MB) stay behind an “Open video” control. That second part is good. The home loop is optional decoration running on the main door.

### 4. Two copies of almost the same app

`apps/heartstone/public` and `apps/local-suite/web` share 1,509 paths. **1,491 of those files are byte-for-byte the same** (about 98.8%). They are still two editions: hosted 0.34 and local 0.33, plus a third payload inside the updater.

If a new mineral is added in only one copy, the other door will not have it. This is the biggest maintenance risk, larger than any single CSS file.

SvobodeX is also stored three ways: hosted source, local source, and a built local web copy. First Breath is a guide, a hosted client, and a local client.

### 5. The local image server keeps looking while it is open

While the suite server is running, it probes the local renderer about every 20 seconds and keeps the image-job loop alive. That is reasonable for a studio you meant to start. It is extra background work if the suite is open only for the body atlas. It is not a bug. It is a choice that can be made quieter later.

### 6. Historical reports are part of the weight

There are on the order of 200 audit-report files, many carried in both copies. They are useful history. They should not all be required to paint the first screen. They are not the main 8.2 MB, but they make the repo and the public folder larger than the running idea.

### 7. What I did not find

- No committed live API keys.
- No HTML autoplay attribute on the main page. The home loop is started by script, and it is muted.
- The body GLB files are hash-protected. That is a safeguard, not a defect.

---

## HeartStone 3D body atlas

This is the part to finish with care, not the part to replace.

### What exists today

A native Three.js viewer with ten compressed anatomy layers, loaded only after you choose 3D anatomy study:

- skin, skeleton, muscles, organs, arteries, veins, nerves, ligaments, lymphatic, fascia
- about **10.6 MB** of model files, plus registration data of about **1.9 MB**
- Draco compression, layer controls, regional studies, and a forearm pose comparison
- 669 of 670 registered sites
- CV1 withheld
- 14 route spans left open on purpose
- 57 large author-anchor adjustments still needing anatomical or cun review
- yoga, tai chi, and full-body motion paused on purpose

The project’s own latest roadmap (`HeartStone_Body_Roadmap_0.22.0`) says completion is a list of accepted capabilities, not a percentage. I agree with that sentence. A fake “80% done” would be less honest than the files you already have.

### What “finished” means in your own roadmaps

Not a new body, and not a clinical certificate. The ordered gates already written down are:

1. Accept the review tools in the real Edge window: lazy load, camera angles, pin, restore.
2. Resolve or explicitly keep each surface gap. Six spans are length-only candidates. Eight still lack support. Unsupported spans stay interrupted.
3. Review the 57 large point-anchor adjustments one by one. Do not call a software correction a clinical measurement.
4. Add one dedicated auricular or reflexology set, with its own anchors and labels, separate from the main channels. Keep the useful 2D maps.
5. Build any tube-of-light or aura layer only as an optional personal overlay, with inputs named, and with no diagnostic claim.
6. Measure first-load, idle, and one-viewer or two-viewer cost on your laptop before claiming it is smoother.
7. Reopen pose and movement only when you choose to. Static studies do not certify motion.

### What I can safely help finish

- Viewer comfort: clearer layer switches, camera framing, labels, error text if a model fails to load, and less work when a layer is hidden.
- Study notes and filters that read the existing registration instead of redrawing it.
- A written pass over the 14 open spans and withheld CV1, recording “keep open” or “needs a source” without inventing a bridge.
- One small reflex or auricular packet in the existing separate-map pattern, after you pick which source system is first.
- Tests that fail if a protected model hash changes by accident.
- Performance notes for the viewer only, after a measurement, not before.

### What I must not do to the atlas

- Do not regenerate or “clean up” the ten GLB models.
- Do not rewrite `registration.json`, `core.js`, or `source-checkpoints.js` to make a gap look closed.
- Do not connect CV1 or the 14 open spans with an unsupported line.
- Do not turn educational correspondences into medical claims.
- Do not start yoga or tai chi motion unless you explicitly reopen that work.

Protected hashes already cover the ten models, `registration.json`, `core.js`, and `source-checkpoints.js`.

---

## Libraries, and how to grow them

Minerals live in numbered batch files, assembled by the page, with tests that the first 440 stayed intact when the set reached 450. Shared sky JSON copies exist for display. The editable catalog is the batch files, not a casual edit inside an old batch.

Oils and plants live across `oil_profiles.js`, `botanical_catalog_data.js`, `aroma-expansion-data.js`, and the hosted `aroma-increment-034.js`. Tests expect 160 unique oil IDs and 160 plant IDs, with the original 150 preserved.

Safe next addition, when you are ready:

1. Add a new numbered file. Do not rewrite batch 06 or the first 150 oils.
2. Keep the old IDs and order.
3. Give each new record a source and an evidence label. If a structure or correspondence is unknown, say unknown.
4. Keep chemistry and tradition in separate fields.
5. Update the count test from 450 or 160 to the new count, and assert the previous records are unchanged.
6. Apply the same addition to the edition you actually run, or the other door will look “missing” a mineral.

I can do that data entry in the repository when you bring the next records. I should not invent mineral, plant, or body facts to fill the libraries faster.

---

## What “I can build it” meant

It did not mean “throw this away and generate a new Svobodaverse.”

In the earlier empty-repo conversation, “build” meant: I can create and edit project files in GitHub, add a page, add a data file, add a test, and open a pull request. I still can.

I cannot:

- open Edge on your laptop or click the local suite from here
- start your Windows launchers, Stable Diffusion renderer, or Ollama model
- see a HeartStone that is running only on your machine
- install the 0.34 updater for you
- certify anatomy, prescribe, or tell you what a mineral or oil will do for a body

If you later give a public URL, I can read that site. Your local `127.0.0.1` address is your computer, not this one.

### Should it be rebuilt from the ground up?

No. Not as the next step, and not as a way to make it smoother.

| | Repair what you have | Rebuild from zero |
| --- | --- | --- |
| Keeps 450 minerals, 160 oils, evidence labels, body hashes, launchers, updater | Yes | Only if every room is copied by hand, which is where things get lost |
| Makes the front door lighter | Yes. This is the actual fix. | Maybe, after months, and only if the loader is designed that way |
| Risk to the body atlas | Low, if protected files stay untouched | High. A new viewer would not inherit your withheld gaps and reviews |
| Time | First loading repair: a focused pass, then you test on the laptop. Library additions: as fast as the records you supply. Atlas gates: one at a time, over the sessions you choose. | Months of reconstruction, then a long proof that nothing you use was dropped. |
| Result | Same house, lighter door | A different house that would still need your content pasted back in |

A rebuild would look cleaner to a programmer and poorer to you. The smoothness problem is that one page loads 133 scripts. That can be changed while every room stays.

I can rebuild a single room only if you explicitly ask for that room to be replaced. I do not recommend it for HeartStone as a whole.

---

## What I can actually help with

Now, in this repository:

- Keep this audit as a file you can download.
- Add mineral, oil, and plant records in the existing batch pattern, with tests.
- Lighten HeartStone’s front door: load a room’s script and CSS when that room opens, starting with the 2.9 MB temple catalog.
- Make the home video wait until you ask, without removing the art.
- Help the body atlas along the gates above, without touching protected models.
- Explain a launcher, a failed updater message, or a room that drifted between hosted and local.
- Write a short “where do I edit” map so future assistants do not edit the wrong copy.

Not from here:

- Click-testing your laptop.
- Running the image generator without the local model installed on a machine I can reach.
- Medical advice, dosing, or claims that a point, oil, or mineral treats anything.
- A ground-up replacement of Svobodaverse.

A code change is not installed on your laptop until you apply an update or refresh the hosted site. GitHub is the source drawer, not the running app.

---

## Next best repair steps

Do these in order. Stop after any step that feels unclear. Nothing below requires deleting a room.

1. **Decide the daily door.** Tell me whether you mostly use the local suite at `http://127.0.0.1:4173`, the hosted HeartStone site, or both. Repairs should land in the door you actually open, then be copied by a known updater, not by hand into three places.
2. **Do not force the 0.34 updater** if your laptop baseline does not match. If you want 0.34 locally, follow `updates/local-heartstone-034/START_HERE.txt` once, and keep the backup path it prints.
3. **First smoothness repair:** stop loading all 133 scripts at startup. Load Mineral Temple, classroom, oils, astronomy, and image studio only when those rooms open. Leave the body doorway as it is. Expected feel: home and body open with less waiting. Every current room remains.
4. **Second smoothness repair:** load room CSS with the room, and leave `styles.css` plus phone layout on the front door. Do this after step 3, so a visual change is easy to undo.
5. **Home video:** keep the SvoNexus card, but do not start the loop until Play is chosen. Honor the existing Minimize control.
6. **Library growth:** next minerals as `mineral_batch_09f` (or the next free number), next oils as a new increment after 160. I can prepare the file shape before you have all the entries.
7. **Body atlas, next breath only:** one Edge review of selection, camera, and Restore on a wrist, ankle, and knee, then a written keep-or-needs-source note for the 14 open spans and CV1. No new motion. No new model files.
8. **Only after the above:** quieter image-server polling when you are not in the studio, and a single map of which folder is canonical for each app.

I have not changed any app code in this pass. This file is the review copy.

---

## Short answers

- The suite is real, connected, and worth keeping.
- The best of it is the preserved catalogs, the labeled evidence, the local image engine, and a body atlas that refuses to fake a finished body.
- The main weight is 8.2 MB of JavaScript and 38 stylesheets on every HeartStone open, plus two near-copies of the same web app.
- The 3D models are already lazy-loaded. Do not rebuild them to make the site faster.
- A ground-up rebuild would take months and would risk the atlas and the libraries. A front-door repair is the better build.
- I can do the repairs in GitHub. You still confirm them in Edge on your machine.

Harmony is never broken.
