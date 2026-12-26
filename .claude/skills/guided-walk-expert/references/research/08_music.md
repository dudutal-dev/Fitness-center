> Working research notes, December 2026. Much of the material comes from search extracts and abstracts rather than full texts; open the source before quoting it. Numbers marked as design are recommendations. **On any conflict, `assets/catalog.json` wins.**

# 08 - Music and soundscape for voice-guided walks and walking/running workouts

> METHOD CAVEAT (applies to every web citation). In this session the page-fetch tool was blocked by the network policy (Spotify, PubMed, PMC, Brunel all refused), so NO full paper or legal page was opened. Every web finding below comes from what the search tool returned (abstract text, quoted snippets, tool summaries). Numbers marked [abstract] were returned as abstract-level text; [secondary] = reported by another source, not by the paper itself. Legal/licence items must be re-read on the official page before a business decision.
> LOCAL = checked directly in the MOVA repo / measured with ffmpeg on 2026-12-26.
> Labels: **E-strong** (meta-analysis / replicated), **E-moderate** (controlled study or a few), **E-weak** (small, mixed, single), **CONV** (industry convention / practice), **DESIGN** (my proposal, derived by inference).

## 0. Master spec table (synthesis - DESIGN unless labelled; evidence behind each choice is in the sections below)

### Takeaway
Three separate decisions per session: (1) does the beat match the step or not, (2) how activating is the music at that tempo, (3) how much room does it leave for the voice. Tempo-match only where pace is a goal; in meditation/spiritual segments the music should not carry a strong beat faster than the walker's steps, because activating music speeds people up.

### Cited Findings (inputs)
- Cadence anchors: 100 steps/min = moderate and 130 = vigorous for ages 21-60; for 61-85, 100/110/120 spm = 3/4/5 METs (E-strong) - [CADENCE-Adults 21-40](https://link.springer.com/article/10.1186/s12966-019-0769-6), [61-85](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8461976/)
- Best beat-step synchrony for walking 106-130 BPM, optimum 120 - [Walking on music / Leman summary](https://pmc.ncbi.nlm.nih.gov/articles/PMC3707869)

### Inferences - TABLE A: pace -> BPM
| Pace zone | Cadence (spm) | 1:1 BPM | Half-time BPM (one beat per 2 steps) | Double feel | Sync mode |
|---|---|---|---|---|---|
| Formal walking meditation (very slow, step-by-step) | <60, irregular | do NOT match | - | - | Beatless / free-time; or none |
| Slow meditative walk | ~60-85 | 60-85 soft pulse | - | - | Asynchronous by default; pulse optional |
| Stroll | ~85-100 | 84-98 | 42-50 (drone feel) | - | Async / light sync |
| Moderate walk | 100-115 | 100-114 | 50-57 | - | Sync 1:1 optional |
| Brisk | 115-125 | 115-125 | 58-62 | - | Sync 1:1 (sweet spot) |
| Power walk | 125-140 | 125-138 | 63-70 | - | Sync 1:1 |
| Easy run | ~155-168 | 155-168 | 78-84 | - | 1:1 or half-time |
| Steady run | ~162-174 | 162-174 | 81-87 | - | 1:1 or half-time |
| Tempo / intervals | ~170-185 | 170-185 | 85-92 | - | 1:1 |
Only the 100 and 130 spm walking anchors are directly sourced here; the <100 bands and all running bands are CONV/DESIGN and vary with height, sex and speed -> always calibrate to the user's own measured cadence.

### Inferences - TABLE B: session type -> full music spec
| Session | BPM | Sync | Arc | Instrumentation | Loudness (bed / under voice) | Silence |
|---|---|---|---|---|---|---|
| Mindful walking / formal walking meditation | none, or 50-66 beatless | none | flat | drone, soft pads, bowls; no percussion, no melody hook | -26 LUFS effective / >=20 LU under voice | 30-60% of time; in nature: music OFF default |
| Breath-led / relaxation walk | 60-80, weak pulse | async | gentle down-slope | pads, felt piano, handpan, harp; no lyrics | same | 20-40% |
| Loving-kindness / gratitude | 60-84 | async | warm swell mid, soft landing | warm strings, wordless choir pads, kalimba | same | 20% |
| Coaching walk - reflection | 80-95 (or 1:1 with stroll) | async | flat, low event density | one motif, organic downtempo; NO vocals at all | >=20 LU under voice; duck stays down through the question | 45-120 s music-only after each question |
| Coaching walk - action/commitment | 106-116 | sync 1:1 if cadence is there | up-slope | light kick + hand percussion, major/open harmony | 18-20 LU | short |
| Spiritual journey | Onset 60-70 -> Ascent 80-90 -> Peak 100-115 (or beatless swell) -> Return 60-75 -> Landing none | async; optional sync at Ascent/Peak | 4 phases (see section 4) | tribal/frame drums, didgeridoo/drone, wordless voice or non-understood language; no overt religious signifiers | 20 LU | planned silence after peak and at the landing (60-180 s) |
| Regular walk workout | 100-130 by target cadence | sync 1:1 | warm-up -> plateau -> cool | groove pop/funk/house, clear beat | -8 to -10 LU below voice between cues; >=15-18 LU under cue | none |
| Power walk / intervals | 125-138 work / 100-110 recovery | sync | square wave | four-on-the-floor | as above | none |
| Easy run | 155-168 (or 78-84 half-time) | sync optional | plateau | relaxed half-time groove | as above | offer "no music" |
| Tempo / interval run | 170-185 work; 120-140 async recovery | sync | square wave | DnB, driving electronic, rock | as above | none |
| Cool-down | 60-80 | none | decrescendo 3-5 min | warm downtempo | - | end on silence |

### Gaps
- No study found that tests a voice-guided meditative/coaching walk with different music beds head to head. Table B is therefore an evidence-informed design, not a validated protocol.

## 1. Music tempo and locomotion

### Takeaway
People do speed up or slow down with music, but most do not lock to the beat by themselves. Spontaneous locking works only when the tempo is within about +/-2.5% of their own cadence. At the same BPM, musical character alone can shift walking speed by ~3% (natural walking) up to ~10% (when asked to walk in time).

### Cited Findings
- Styns 2007: tested 50-190 BPM; strongest synchronisation ~106-130 BPM; optimum 120 BPM; people walk faster to music than to metronome ticks (E-moderate) - [Leman 2013, PMC3707869](https://pmc.ncbi.nlm.nih.gov/articles/PMC3707869), [Walking on music](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_68391688)
- Leman 2013: 52 stimuli, ALL at 130 BPM in 4-beat metre, open field; some "activating" music raised speed and some "relaxing" music lowered it relative to metronome; since tempo was fixed, the change is in STRIDE LENGTH; "resonance zone" 110-130 BPM - [PLOS ONE 0067932](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0067932), [ScienceDaily](https://www.sciencedaily.com/releases/2013/07/130710182938.htm)
- Size: about +/-10% velocity when synchronising is the task, about +/-3% in spontaneous walking [secondary, by the same group] - [Maes, Buhmann & Leman 3Mo](https://www.researchgate.net/publication/311307454_3Mo_A_Model_for_Music-Based_Biofeedback)
- Buhmann 2016 (tempo-matched, no instruction to sync): three sonic features explained 56% of variance in the velocity effect; being in phase with the beat did not contribute - [PLOS ONE 0154414](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0154414)
- Franek 2014, real city walk: fast energetic music -> faster walking, slow relaxing -> slower; synchronisation occurred only occasionally - [Frontiers](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.01361/full)
- Low-groove music was detrimental to gait in weak beat-perceivers (slower, shorter steps than uncued) - [Grahn lab paper](http://www.jessicagrahn.com/uploads/6/0/8/5/6085172/12.pdf)
- Van Dyck 2015 running: 16 recreational runners, tempo shifted by 1/1.5/2/2.5/3% in the last two of four 200 m laps; cadence adapted linearly with shift; women more than men - [Sports Med Open](https://link.springer.com/doi/10.1186/s40798-015-0025-9). Later summarised by the group as: uninstructed synchronisation holds when music deviates <=2.5% from own cadence - [PMC6283599](https://pmc.ncbi.nlm.nih.gov/articles/PMC6283599)
- Tempo changes up to 3% were described as imperceptible - [Van Dyck 2015 PDF](https://www.researchgate.net/publication/280102918_Spontaneous_Entrainment_of_Running_Cadence_to_Music_Tempo)
- Van Dyck 2021 (33 recreational runners, 4-min runs): instruction to follow the beat raised entrainment (~0.62 vs 0.51; P=0.009, eta2=0.20) BUT lowered speed and shortened steps - [Ann NY Acad Sci](https://nyaspubs.onlinelibrary.wiley.com/doi/full/10.1111/nyas.14528)
- D-Jogger (Moens 2014), four alignment strategies: best practical one is "period-adaptive, phase-starting" = track starts at the walker's tempo AND on the footfall, then the human keeps the lock; forced continuous phase correction = no human entrainment; tempo-following with random phase = wobbling - [PLOS ONE 0114234](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0114234); a later review says starting in phase gave significantly more consistent patterns and tempo-only adjustment was less effective [secondary] - [Frontiers 2016](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2016.00548/full)

### Inferences
- Tolerance in practice: 110 BPM +/-2.5% = 107-113; 120 = 117-123; 168 = 164-172. A library with a track every ~5 BPM covers the 100-130 walking range with <=2.5% time-stretch.
- Pace steering: to raise cadence, move tempo in steps of <=2-3%, hold 60-120 s, then next step. Never jump 110 -> 125 inside a segment; use a new segment with a spoken cue.
- To SLOW a walker in a meditative segment: drop rhythmic density and "drive" first (remove kick/shaker stem), tempo second. A track at 110 BPM with a kick under a "walk slowly" instruction fights the guide.
- Half-time: 60 BPM at 120 spm or 84 at 168 keeps a calm feel while remaining step-compatible. Musically standard, but no trial of it was found (DESIGN).

### Gaps
- Styns' and Leman's exact percentages, and any experiment on half-time matching or on 60-90 BPM slow walking, were not found.

## 2. Synchronous vs asynchronous music; preferred tempo by intensity

### Takeaway
Music helps effort feel better (g=0.48) and performance modestly (g=0.31). Fast beats slow. Synchronous is NOT proven better for performance than background music. So beat-sync is an optional feature, not a requirement.

### Cited Findings
- Terry et al. 2020, 139 studies, ~600 effect sizes, 3,599 participants (E-strong): affective valence g=0.48; physical performance g=0.31; perceived exertion g=0.22; oxygen consumption g=0.15; heart rate g=0.07 (n.s.) - [USQ record](https://research.usq.edu.au/item/q57x6/effects-of-music-in-exercise-and-sport-a-meta-analytic-review)
- Fast tempo g=0.38 (larger than slow-to-moderate; the slow figure was cut off). Synchronous performance g=0.44 vs asynchronous g=0.31, and the authors note the absence of a differential effect - [APA PDF](https://www.apa.org/pubs/journals/features/bul-bul0000216.pdf)
- Preferred tempo is not linear with heart rate: 125-140 BPM on cycle ergometer (40-90% HRR); 123-131 BPM on treadmill; at 40-60% HRR medium vs fast did not differ, at 75% fast (140) was preferred; >140 may overload attention [authors' hypothesis] - [Brunel record 14190](https://bura.brunel.ac.uk/handle/2438/14190), [Brunel 14190](https://bura.brunel.ac.uk/bitstream/2438/14190/1/FullText.pdf), [NPR](https://www.npr.org/2011/09/13/140438368/maximizing-your-workout-with-the-right-tunes)
- Synchronous running to exhaustion: 19 runners, both metronome and cadence-matched motivational music lengthened time to exhaustion vs none, with no difference between the two - [Bood 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3737354). Elite triathletes: +18.1% (motivational) and +19.7% (neutral) vs no music [secondary, cited in Bood] (small samples)

### Inferences
- Running needs two valid strategies: sync 160-180 BPM, or async 123-140 BPM as mood music. Let the user choose "music on my step" / "music for mood".
- The benefit for beginners/easy effort is mostly pleasure, so user taste outranks perfect BPM.

### Gaps
- Synchronous-vs-async g for affect/RPE not seen. "120 BPM = fast" cutoff is from secondary sources only.

## 3. Music for relaxation, meditation and coaching; nature sound; silence; lyrics

### Takeaway
Calming music has a real medium effect on stress; slow tempo (60-80/90) is a trend, not a proven moderator. Nature sound has comparable support. Whether music improves meditation over silence is unresolved: novices tend to prefer music, experienced meditators silence -> make it a switch. For coaching: no lyrics.

### Cited Findings
- de Witte 2020 (music interventions): physiological stress d=.380, psychological d=.545 (E-strong) - [PubMed 31167611](https://pubmed.ncbi.nlm.nih.gov/31167611/)
- de Witte 2022 (music THERAPY, 47 studies, 76 effects, 2,747 participants): d=.723 [.51-.94] - [PubMed 33176590](https://pubmed.ncbi.nlm.nih.gov/33176590/). This involves a therapist; do not claim it for an app.
- Tempo 60-80 BPM (a later text by the same author says 60-90) showed a TREND on psychological outcomes, not a significant moderator; lyrics vs instrumental: no significant moderation for stress - [UvA PDF](https://pure.uva.nl/ws/files/58927620/Effects_of_music_interventions_on_stress_related_outcomes_a_systematic_review_and_two_meta_analyses.pdf), [thesis](https://pure.uva.nl/ws/files/64701439/Thesis.pdf)
- Lyrics and verbal thinking: Souza & Leal Barbosa 2023, N=113-123 within-subject: lyrics hurt verbal memory, visual memory and reading comprehension at d about -0.3; instrumental had no credible effect; arithmetic n.s. (E-moderate; not tested on reflection/coaching) - [J Cognition, PMC10162369](https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/)
- Vocals in music impair speech comprehension more than instrumental - [Memphis thesis](https://digitalcommons.memphis.edu/cgi/viewcontent.cgi?article=4404&context=etd); FAMILIAR music also impairs it, with or without vocals - [Brown & Bidelman](https://bidelman.lab.indiana.edu/pdfs/bl2025.pdf)
- Nature sounds, Buxton 2021 PNAS: stress/annoyance g=-0.60 (CI -0.97 to -0.23); health/positive affect g=1.63 (CI 0.09-3.16, very imprecise); water best for health/mood, birds best for stress - [PMC8040792](https://pmc.ncbi.nlm.nih.gov/articles/PMC8040792)
- Birdsong + green space gave the best outcomes, traffic noise + urban the worst (106 students, 2x2, seated, headphones) - [NC State](https://news.ncsu.edu/?p=1536596)
- Meditation music vs silence - mixed (E-weak): didgeridoo group (n=74) more relaxation/less stress than silent breath meditation - [PMC6769210](https://pmc.ncbi.nlm.nih.gov/articles/PMC6769210/); 31-student RCT: sitting meditation reduced test anxiety, music meditation did not - [ResearchGate](https://www.researchgate.net/publication/362007966_Sitting_Meditation_Mindfulness_and_Music_Meditation_Effects_on_Overall_Anxiety_and_Test_Anxiety_in_a_College_Student_Population)
- Experienced meditators tended to prefer silence, novices background music - [pilot study](https://www.researchgate.net/publication/333436081_A_pilot_study_investigating_preferred_background_sounds_during_mindfulness_meditation_What_would_you_like_to_hear), [LKM study PMC10968550](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10968550/)

### Inferences
- Environment rule (DESIGN): ask "where are you walking?" -> Nature/park: voice + transparency mode, music off or sparse. Noisy street: soft music or water/birds bed. Treadmill/indoor: full music or nature bed.
- Playing recorded birds over real birds is pointless; recorded nature is for urban/indoor walks.
- Lyrics: allowed only in regular workouts; excluded from coaching, meditation and any segment with frequent cues. Wordless voice is OK if not in the 1-4 kHz speech foreground.
- Prefer original/unfamiliar music under speech (two reasons: Bidelman finding + no personal associations).

### Gaps
- No direct trial of headphone music vs silence while walking in nature. "Silence/transparency is better in nature" is a reasoned default, not a proven fact.

## 4. Journey music, drumming, binaural beats, 432/528 Hz

### Takeaway
The phase arc (onset-ascent-peak-return) is well established PRACTICE from psychedelic therapy and GIM; its transfer to a sober walk is untested. Drumming near 4 beats/s has emerging, not conclusive, evidence. Binaural effects are small-to-medium with inconclusive mechanism; 432/528 Hz has no solid basis for a claim.

### Cited Findings
- Kaelen 2018: 19 patients with treatment-resistant depression; quality of the music experience predicted reduction in depression at 1 week, general drug intensity did not; music had both "welcome" and "unwelcome" influences (E-weak: small, correlational, with drug) - [Springer](https://link.springer.com/article/10.1007/s00213-017-4820-5). Reported r=.57-.60 for liking, resonance, openness [secondary, unverified] - [agpedia](https://agpedia.org/cite/kaelen2018hidden-therapist)
- Four-phase scheme for ~6 h: Onset 0-1 h, Ascent 1-2 h, Peak 2-4 h, Return 4-6 h; calming music liked in onset/ascent/return, more emotive/cinematic in late ascent and peak - [MAPS bulletin](https://maps.org/?p=338997)
- Johns Hopkins playlist: 7 h 40 min, sweeping arc, curated by Bill Richards - [JHU Hub](https://hub.jhu.edu/2020/11/11/psychedelic-psilocybin-playlist/); criticised as skewed to classical/Christian music - [Berkeley podcast](https://psychedelics.berkeley.edu/?p=61727)
- Copenhagen Music Program (Messell 2022): four criteria - match the intensity profile; cultural/style diversity; avoid vocals in familiar languages; avoid direct religious connotations; phases Ascent-Peak-Descent; pieces rated on a Taxonomy of Therapeutic Music and sequenced by GIM method - [Frontiers](https://public-pages-files-2025.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.873455/text); a case study found it unsuitable for Indigenous participants - [PMC10313335](https://pmc.ncbi.nlm.nih.gov/articles/PMC10313335/)
- GIM (Bonny Method): systematic review calls evidence "promising" for series of 6+ sessions, no pooled estimate - [McKinney & Honig](https://www.researchgate.net/publication/311545503_Health_Outcomes_of_a_Series_of_Bonny_Method_of_Guided_Imagery_and_Music_Sessions_A_Systematic_Review); within a depression meta-analysis GIM SMD -1.08 (therapist-led) - [PMC7673528](https://pmc.ncbi.nlm.nih.gov/articles/PMC7673528/)
- Drumming, Gordon et al. 2026 (Sci Reports 16:10204), n=40, 10-min blocks at 1.5 / 4 / 9.5 beats/s with EEG: individual neural tracking at 4/s predicted altered experience; one summary says 4/s was not stronger on average, and 9.5/s exceeded 1.5/s -> group effect of "4 beats/s" NOT established - [Nature](https://www.nature.com/articles/s41598-026-37700-x), [PubMed](https://pubmed.ncbi.nlm.nih.gov/41888165/), [recap](https://consciousnesslibrary.org/recaps/altered-states-of-consciousness-2026-03)
- Practice range: shamanic drumming described as 4-7 Hz - [PMC4085008](https://pmc.ncbi.nlm.nih.gov/articles/PMC4085008); Harner style ~220 beats/min (~3.7/s) - same result set. Trained practitioners reach altered-state scores; this is expertise, not only sound (24 practitioners vs 24 controls) - [Huels 2021](https://pubmed.ncbi.nlm.nih.gov/33815077/)
- Binaural beats: g=0.45, 22 studies, 35 effects (cognition, anxiety, pain) - [Garcia-Argibay](https://pubmed.ncbi.nlm.nih.gov/30073406/); memory/attention g=0.40, 15 studies - [PubMed 35842538](https://pubmed.ncbi.nlm.nih.gov/35842538/); but EEG entrainment evidence across 14 heterogeneous studies "inconclusive at best" - [Ingendoh 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10198548)
- 432 Hz: small studies with slightly larger HR drop than 440/443 (e.g. crossover, n=43 cancer patients) - [PMC11755923](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11755923/); pilot authors ask for larger RCTs - [PubMed 35545982](https://pubmed.ncbi.nlm.nih.gov/35545982/). 528 Hz: no study isolating it found; bundled interventions only.
- Safety: for epilepsy, sources (mostly commercial) advise medical consultation; risk described as theoretical with no documented case found; isochronic tones have few safety studies - [Healthline](https://www.healthline.com/health/isochronic-tones), [brain.fm](https://www.brain.fm/blog/binaural-beats-safety)

### Inferences - journey arc scaled to a 30 / 45 min walk (DESIGN)
| Phase | Share | 30 min | Music | Voice |
|---|---|---|---|---|
| Arrival | 10% | 0-3 | drone, footsteps/nature, no beat | orient, safety, intention |
| Onset | 15% | 3-7.5 | 60-70 feel, soft pulse | body/breath, sparse |
| Ascent | 25% | 7.5-15 | 80-100, layers enter one by one | shorter lines, longer gaps |
| Peak | 20% | 15-21 | fullest harmony, 100-115 groove OR beatless swell; emotive | 1-2 lines, then 2-4 min music only |
| Silence | 5% | 21-22.5 | none / environment | none, one cue before and after |
| Return | 15% | 22.5-27 | 60-80, familiar motif returns | meaning, integration |
| Landing | 10% | 27-30 | fades to silence | reorient: look around, name place |
- Neat compatibility: eighth-note frame drum at 110-120 BPM = 3.7-4.0 strokes/s, so a "shamanic" layer can coexist with 1:1 brisk walking on the quarter notes.
- Do not aim for trance while walking: no eyes-closed cue, no isochronic/binaural layer by default, no >5 min uninterrupted 4/s drumming near roads. Binaural also needs stereo headphones, blocking hearing of traffic.
- Copy rule: never claim "opens frequencies", "theta activation", "432 heals". Allowed: "tuned warmer", "inspired by drumming traditions". Name traditions respectfully; avoid presenting an app track as Indigenous ceremony.

### Gaps
- No evidence retrieved on journey music in walkers or sober lay users; no epilepsy-foundation source reached.

## 5. Transitions, adaptive layers, ducking, intentional silence

### Takeaway
Best fit is vertical layering (same-tempo stems, add/remove by pace or phase) inside a segment, and a tempo change only at segment borders. Transition times are convention, not research.

### Cited Findings
- Vertical layers are faded in/out by state; stems must share tempo, metre and harmony - [Wikipedia: Adaptive music](https://en.wikipedia.org/wiki/Adaptive_music), [Game Developer](https://gamedeveloper.com/audio/adaptive-music-in-competitive-games) (CONV)
- Horizontal changes should land on beat/bar boundaries - [bugnet.io](https://bugnet.io/blog/adaptive-music-a-beginners-guide) (CONV)
- Patent for a running app adjusts adaptive-track tempo to runner speed, using native versions e.g. 70/120/172 BPM rather than one stretched file - [US 10847129](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10847129) (note: patent -> check freedom to operate if building pace-adaptive stems)
- RISE (2025) aligned high-energy song sections with intense intervals; judged seamless, n=12 - [arXiv 2509.17112](https://arxiv.org/html/2509.17112v1)
- iOS native: `.duckOthers` lowers other apps' audio - [Apple docs](https://developer.apple.com/documentation/avfaudio/avaudiosession/categoryoptions-swift.struct/duckothers.md). Android: `AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK`, automatic since Android 8; typical duck 0.2x = -14 dB - [Android docs](https://developer.android.com/media/optimize/audio-focus)
- iOS web: `audio.volume` is always 1 - [WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=176045), [MDN](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volume); reports conflict on Web Audio gain and background suspension - [WebKit 261554](https://bugs.webkit.org/show_bug.cgi?id=261554)
- LOCAL: MOVA already routes `<audio>` through a Web Audio GainNode for this reason (fitness-studio/js/coach/music.js): FULL gain 0.42, DUCK 0.13 (= 10.2 dB duck), attack 0.25 s, hold 1.5 s, release 1.2 s, minimum dwell 40 s.

### Inferences - spec (DESIGN/CONV)
| Event | Meditative / journey | Coaching | Workout |
|---|---|---|---|
| Track-to-track | 8-15 s equal-power crossfade, beatless tail | 6-10 s | 2-4 s, beat-matched, on bar |
| Segment mood change | layer out 10-20 s, new layer in on phrase | 8 s | next bar/phrase, with spoken cue |
| Minimum dwell | 3-5 min | 2-3 min | 40-60 s |
| Pace-triggered layer change | only after pace deviates >=30-45 s | same | after 15-20 s |
| Duck attack / hold / release | 0.4-0.6 s / 2-3 s / 3-4 s | 0.4 / 2 / 2.5 s | 0.2 / 0.8-1.5 / 1.2 s |
| Harmony | same key or +/-1 on circle of fifths, or via drone/silence | same | less critical |
- Start music ~0.5 s before voice drops out; never let the music swell in the middle of a reflective pause after a question: hold bed level flat.
- Intentional silence always needs a spoken frame ("the next two minutes are quiet, I'm with you") - otherwise a user thinks the app crashed. Return with a soft bell, not a voice.
- When user falls off target pace in a WORKOUT: voice first, drums layer second, tempo last. In MEDITATION: no pace correction through music except thinning.

### Gaps
- No controlled evidence on crossfade length, dwell or key matching for guided walks.

## 6. Loudness, masking, phone speakers, headphone safety

### Takeaway
Target voice -16 LUFS, music bed ~20 dB below while speaking, high-pass ~90 Hz and dip 1-4 kHz. MOVA's current mix measures ~18 LU separation: close, slightly tight.

### Cited Findings
- WCAG 1.4.7 (AAA): background >=20 dB below speech; W3C example voice -17.5 dB, music -37.5 dB - [W3C](https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio), [G56](https://www.w3.org/WAI/WCAG22/Techniques/general/G56.html)
- Apple Podcasts: -16 LKFS +/-1, true peak <= -1 dBFS - [Apple](https://podcasters.apple.com/support/audio-requirements); AES TD1008 speech -18 LUFS, music -16/-14 [secondary] - [Production Advice](https://productionadvice.co.uk/td1008/)
- Speech intelligibility lives in 1-4 kHz; advice ranges from a 5-10 dB music cut there - [DPA](https://www.dpamicrophones.com/mic-university/background-knowledge/facts-about-speech-intelligibility/) - to a gentle 2-4 dB - [VoxBooster](https://voxbooster.com/blog/mix-voice-with-background-music/) (CONV)
- Phone speakers: usable ~500 Hz-10 kHz [vendor] - [Sonarworks](https://www.sonarworks.com/blog/learn/make-your-mix-sound-great-on-small-speakers); one measured phone 230 Hz-10 kHz +/-3.5 dB - [Sound & Vision](https://www.soundandvision.com/content/htc-one-video-and-audio-measurements-page-2?qt-related_posts=2); make bass audible through 250-700 Hz harmonics - [LANDR](https://blog.landr.com/make-bass-audible-phone-speakers)
- Headphones and traffic: mixed. One-ear and bone-conduction helped situation awareness - [Georgia Tech thesis](https://repository.gatech.edu/entities/publication/a135e8b0-33d8-43ec-9230-303064324bff); 60-adult VR crossing study (55/65 dBA, bone conduction) found mainly gender and genre mattered - [McBride 2017](https://stc.utk.edu/wp-content/uploads/sites/8/2019/07/McBride-OE-2017-Final.pdf)
- LOCAL (ffmpeg ebur128, 16 tracks + 5 voice clips): voice "or" -16.3 to -16.8 LUFS; walk_1-4 -17.7 to -18.2; run -17.4/-17.8; medcalm/medbeat -19.1 to -20.2; coach -17.4/-18.0; deep -17.1 to -17.8. Peak up to -1.2 dBFS on one voice clip.
- LOCAL: journey music can sound harsh when turned up; cause = sub-60 Hz energy up to 45% of a track; fix in tools/clean_music.sh = triple 90 Hz high-pass, -4 dB at 3 kHz, -4 dB shelf at 6.5 kHz, low-pass 13 kHz, loudnorm -18 LUFS / -3 dBTP.

### Inferences
- Current effective levels: voice -16.4 at gain 0.9 = -17.3 LUFS; ducked music -18 at 0.13 = -35.7 -> **18.4 LU gap**; un-ducked -25.5 -> 8.2 LU below voice. For meditative/coaching set DUCK = 0.11 -> 19.9 LU. (LU approximates, but is not identical to, the W3C dB(A) measure.)
- Normalise ALL music pools to one value (-18 LUFS, <= -3 dBTP); today there is a ~3 LU spread between pools (deep -17.1 vs medbeat -20.2), so the "deep journey" bed is louder than the meditation bed.
- On open phone speaker outdoors, wind/traffic erode the gap: offer "voice clearer" (duck 0.06-0.08 or music off).
- Safety copy: one ear or transparency near roads; no noise-cancelling outdoors.

### Gaps
- No controlled study giving an ideal speech-to-music ratio outdoors while walking.

## 7. Sourcing and licensing (status late 2026)

### Takeaway
Own/generated files are the only route that allows ducking, stems, BPM control and offline. Spotify and Apple Music terms prohibit blending/synchronising their audio inside the app; at most, voice cues over the user's own external player via OS ducking. ElevenLabs commercial use is broad but in-app embedding is not explicitly addressed in what I could see -> get written confirmation.

### Cited Findings
- Spotify Developer Policy: do not build something that synchronises recordings with visual media, nor a system that blends Spotify content with other audio (incl. other Spotify content); Streaming SDAs may not be sold or carry ads/sponsorship [snippet of official page] - [Spotify policy](https://developer.spotify.com/policy/). Forum: user must be Premium - [community](https://community.spotify.com/t5/Spotify-for-Developers/Usage-of-Spotify-API-in-social-media-app/m-p/6877844/highlight/true)
- Spotify extended access (forum reports): registered business, launched service, >=250,000 MAU; Development Mode capped at a handful of users (5 or 25, sources conflict) - [community](https://community.spotify.com/t5/Spotify-for-Developers/Updating-the-Criteria-for-Web-API-Extended-Access/td-p/6920661/page/2)
- Spotify Audio Features / Audio Analysis (tempo, key) closed on 2024-11-27 to new and development-mode apps - [Spotify blog](https://developer.spotify.com/blog/2024-11-27-changes-to-the-web-api). AcousticBrainz: frozen since 2022, dump downloadable - [community](https://community.spotify.com/t5/Spotify-for-Developers/Changes-to-Web-API/m-p/6545802)
- Spotify Web Playback SDK: iOS supported with limits (user gesture; Premium) - [docs](https://developer.spotify.com/documentation/web-playback-sdk); developers report setVolume ineffective on iOS and stops in background - [community](https://community.spotify.com/t5/Spotify-for-Developers/Spotify-Web-SDK-iOS-Safari-Chrome-Playback-Issues-Setting-Volume/td-p/5316263)
- Apple: guideline 4.5.2 - user must initiate playback and have standard controls; no payment for/indirect monetisation of Apple Music access; MusicKit content may not be modified or synchronised with other content unless documentation permits - [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [2020 licence copy](https://ist.cvut.cz/wp-content/uploads/2020/05/Apple_Developer_Program_License_Agreement_20200323.pdf) (old version; re-check)
- ElevenLabs Music: terms updated 2026-10-09; commercial use on self-serve plans except film, TV, radio and "Studio Games"; streaming-platform release only from Creator; Free-tier rights conflict between sources; no source addressed in-app embedding [all secondary] - [erasy](https://erasy.co/blog/elevenlabs-music), [deadmod](https://deadmod.com/news/elevenmusic-downloads-streaming-plan-rights/); official page to read: [model-specific terms](https://elevenlabs.io/eleven-music-model-specific-terms). LOCAL: MOVA's music is made with ElevenLabs Music (header of music.js).
- Suno: paid plans only; from 2026-09-03 commercial use tied to downloads (Pro 20/month, Premier 60/month); no warranty of copyright; v6 (2026-09-09) licensed with Warner, BMG, Believe; Universal and Sony still suing, second suit 2026-09-18 [mostly secondary] - [MBW](https://www.musicbusinessworldwide.com/suno-v6-ai-music-models-launch-in-partnership-with-wmg-bmg-and-believe/), [Mubert blog (competitor)](https://mubert.com/blog/suno-commercial-use-plans-downloads)
- Stable Audio 3.0 (May 2026): up to 6 min, open weights for Small/Medium; outputs commercially usable under Community License, Enterprise above $1M annual revenue - [Stability](https://stability.ai/license), [announcement](https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models)
- Fitness-specific licensed B2B catalogue exists (Feed.fm); it says consumer APIs limit commercial use [vendor interest] - [Feed.fm](https://www.feed.fm/music-for-fitness-apps)

### Inferences
- Recommended: (1) original generated library as core; (2) keep prompt, date, plan and terms version per track as proof; (3) Stable Audio as a second source for beds/stems; (4) avoid Suno as a base while litigation is open; (5) in a native app offer "play my own music" - the user runs Spotify/Apple Music externally, our app only speaks with OS ducking. This does not use their SDKs; lower risk, but have it checked legally.
- Since BPM metadata is not available from Spotify, "match my playlist to my cadence" is not feasible there. For own files store: bpm, key, beat offset (first downbeat), energy 1-5, drive (activating/relaxing), vocals none/wordless/lyrics, phase, LUFS.
- LOCAL library by generation prompt: walk 112-124 BPM; medcalm 80-88; medbeat 104-116; coachcalm 80-88; coachbeat 106-112; run 138 and 166-174. Prompted BPM is not measured BPM -> verify with a beat tracker. MISSING: 92-104 (stroll->moderate), 126-138 (power walk), 155-165 (easy run/beginners), beatless walking beds 50-66, stem versions.

### Gaps
- Official ElevenLabs text on embedding music in a paid/mobile app; official Spotify quota page; Udio terms; Israeli collecting-society (ACUM) treatment of AI music - not verified.
