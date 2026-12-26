> Working research notes, December 2026. Much of the material comes from search extracts and abstracts rather than full texts; open the source before quoting it. Numbers marked as design are recommendations. **On any conflict, `assets/catalog.json` wins.**

# Voice for guided walking audio: tone, prosody, tempo, amount of talking, Hebrew TTS (2026-12-26)

**How to read this.** Page fetching was blocked by the session network policy (Springer, Essex, SDU, selfdeterminationtheory.org, elevenlabs.io all refused). Every external finding therefore comes from **search results that quoted or summarised the abstract/page**, not from full texts read end to end. Verify a number at the source before publishing it as a quotation.

Labels: EVIDENCE = **[RCT]**, **[EXP]** experiment, **[ACOUSTIC]** measurement, **[CORR]** correlational, **[MEASURED]** measured by me on MOVA's files. **[DOC]** = vendor documentation. CONVENTION = **[PRACT]** practitioner/blog/vendor opinion. **[DESIGN]** = my recommendation, not evidence.

## 0. Master tables: voice spec per session type (for the skill)

### Takeaway
No study gives a complete numeric voice spec per meditation type. The *direction* is evidence-based (relaxation: lower, softer, slower, flatter; cheering: higher, louder, more varied; support: soft and unforced). **All exact numbers in tables A and B are [DESIGN]**, anchored to the measured current MOVA voice "Or" and to Hebrew speech norms.

**Table A: delivery.** Artic wpm = Hebrew words/min while voicing (pauses excluded). Net wpm = with the pauses inside a talk block. Talk share = talk blocks incl. short pauses / session time. F0 relative to that voice's own neutral, in semitones (st). Range = 5th-95th percentile.

| Session type | Artic wpm | Net wpm | Pause inside block | Silence between blocks | Talk share | F0 shift / range | Level vs neutral |
|---|---|---|---|---|---|---|---|
| Mindful walking | 105-120 | 60-70 | 1.5-3 s | 60-150 s | beginner 15-25%, experienced 8-12% | -1 to -2 / 5-7 st | -2 dB |
| Body scan, walking | 100-115 | 50-60 | 3-5 s | 20-45 s | 25-35% | -2 / 4-6 st | -2 to -3 dB |
| Breath / step count | on the step grid, one short word per step | n/a | locked to cadence | count 4-6 cycles, then 60 s off | 10-20% | 0 / 3-5 st | -1 dB |
| Loving-kindness | 105-115 | 50-60 | 4-6 s after each phrase (room to repeat it) | 30-60 s | 25-35% | 0 to +1 / 6-8 st | -2 dB |
| Gratitude | 110-125 | 60-75 | 2-4 s | 60-120 s | 15-20% | 0 to +1 / 7-9 st | -1 dB |
| Coaching | 120-135 | 65-85 | 1.5 s; 8-15 s after a question | then 90-240 s to think | 10-18% | 0 / 8-10 st | 0 to -1 dB |
| Spiritual / visionary journey | 95-115 | 45-60 | 2-5 s | 45-120 s | 20-30% | -2 to -3 / 6-9 st | -2 dB |
| Seated night / sleep | 90-105, falling | 40-50 | 4-8 s | 30 s growing to 180 s | 30% falling to 0-5% | -1 falling to -3 / 5 falling to 3 st | -2 falling to -6 dB |
| Energising / joy walk | 130-150 | 85-110 | 0.5-1 s | 45-120 s | 12-20% | +1 to +2 / 9-12 st | +1 to +2 dB |
| Regular / brisk walk cues | 130-145 | 100-120 | 0.4-0.7 s | event-driven | 5-10% | 0 / 9-12 st | 0 |
| Easy run | 135-155 | 110-130 | 0.3-0.6 s | 2-4 min | 5-10% | 0 to +1 / 10-13 st | +1 dB |
| Interval start / last push | 150-170 | 130-150 | 0.2-0.4 s | per event, 1-7 words | n/a | +2 to +4 / 12-14 st | +3 dB perceived |

**Table B: casting and TTS.** All [DESIGN]. Voice age is a casting suggestion only: no evidence was found on it. Tags are candidates to audition, not documented tag names. Stability values are starting points; their exact effect on v4 is unverified.

| Session type | Voice (gender / apparent age) | Neutral F0 | Timbre and contour | Tags to audition | Stability / similarity |
|---|---|---|---|---|---|
| Mindful, gratitude | F default, M option / 35-50 | F 150-185, M 95-120 Hz | Warm modal, slightly airy, falling ends | `[calm] [softly]` | 0.6-0.7 / 0.8 |
| Body scan, sleep | F low or M low / 40-55 | F 145-170, M 85-110 Hz | Even, flat, long falls | `[softly] [slowly]` | 0.7-0.8 / 0.8 |
| Loving-kindness | F default, M option / 35-50 | F 160-190, M 100-125 Hz | Audible smile, soft onsets | `[warm] [gentle]` | 0.6 / 0.8 |
| Coaching | either; user picks / 35-50 | F 165-195, M 100-125 Hz | Conversational, curious, unforced; no sharp rise on questions | `[warm] [curious]` | 0.5 / 0.8 |
| Spiritual journey | F low or M low / 40-60 | F 145-170, M 85-110 Hz | Resonant, slight breath, story arc; never full whisper | `[low, warm voice] [slowly]` | 0.5-0.6 / 0.8 |
| Energising, joy | F or M / 28-40 | F 180-215, M 110-140 Hz | Bright, smiling, no push | `[bright] [smiling]` | 0.4-0.5 / 0.8 |
| Walk and run training | F or M / 25-40 | F 190-230, M 115-150 Hz | Clear, energetic, supportive, never harsh | `[friendly]`, push: `[energetic]` | 0.35-0.5 / 0.8 |

Pace cue inside a meditation: 5-9 Hebrew words, in the session's own tone, at most once per 2.5 min (MOVA's current rule), never within 20 s of another cue.

### Cited Findings
- Sources for each direction are in sections 1-9.

### Inferences
- Confidence: direction medium to high; exact numbers low. Test by ear with users.

### Gaps
- No published numeric spec for loving-kindness, body-scan, coaching or visionary-journey voices.

## 1. Prosody evidence: meditation, relaxation, hypnosis

### Takeaway
A voice that **gets lower, softer and slower across the session** beat a conversational voice on muscle relaxation. Hypnosis voices are lower, quieter, flatter and less voiced. Extensive whispering appears to be disliked.

### Cited Findings
- **[RCT]** Knowlton & Larkin 2006: 48 highly anxious young women, 4 arms. The recommended therapist voice *decreased in tone, volume and rate across the session*. Only that arm had a significant EMG reduction versus the other three, and it was rated "more facilitating" than the conversational voice. Heart rate and self-reported anxiety fell in all arms, so the voice-specific benefit is on muscle tension only. — [PubMed](https://pubmed.ncbi.nlm.nih.gov/16941239/)
- **[ACOUSTIC]** Remacle, Todorova & Zambra 2017 (poster): 32 French-speaking hypnotherapists read the same text in normal and induction voice. Induction: less voicing (p<.001), lower F0 and SPL (p<.001), less SPL variability (p=.003), trend to less F0 variability (p=.056). Breathiness and longer pauses were still untested hypotheses. — [ORBi](https://orbi.uliege.be/handle/2268/214666)
- **[ACOUSTIC]** Grataloup & Remacle 2026: 32 hypnotherapists, reading and spontaneous speech; spectrogram models performed better, suggesting cues beyond the classic measures. — [PubMed](https://pubmed.ncbi.nlm.nih.gov/42888125/)
- **[ACOUSTIC]** Niebuhr & Hacker 2026, "From Calm to Command", compares US CEOs and guided-meditation coaches on pitch, voice quality and pausing. Abstract only; no numbers seen. — [SDU](https://portal.findresearcher.sdu.dk/en/publications/from-calm-to-command-acoustic-strategies-of-corporate-leaders-and/)
- **[EXP]** "Hindering or Helping?" (Mindfulness 2023): 138 participants, 24 recordings. Form, pace, whispering and artifacts affected ratings. — [Springer](https://link.springer.com/article/10.1007/s12671-023-02264-8). A secondary summary says extensive whispering was rated lowest. — [invitemindfulness](https://invitemindfulness.com/qualities-of-guided-meditation-recordings-systematically-analyzed/)
- **[EXP]** Radio ads (Frontiers in Communication 2023): preferred calm style had lower pitch, *faster* rate with *longer pauses*, softer and breathier voice. — [Frontiers](https://www.frontiersin.org/journals/communication/articles/10.3389/fcomm.2023.1176423/full)

### Inferences
- Create calm with pauses, softness and falling pitch, not by stretching syllables.
- A session needs a downward trajectory, not one constant "calm" setting: produce opening / middle / deep versions.
- Avoid full whisper outdoors: it has no voicing and is easily masked by traffic and wind.

### Gaps
- "Menhart & Cummins 2022" was not confirmed: the search returned no paper under those names. Do not cite it. (A paper on voice qualities in meditation apps exists, section 3.)
- No Hz, dB or syllables/s values were visible in the hypnosis, CEO/coach or meditation studies. No acoustic study of Yoga Nidra found.

## 2. Coaching, motivating and controlling voice

### Takeaway
Pressure is heard in the *sound*: loud, fast, harsh. Supportive tone is quieter, slower, milder. Voice quality matters most; findings on pitch conflict.

### Cited Findings
- **[ACOUSTIC]** Controlling prosody: lower pitch, louder, faster, harsher than autonomy-supportive. — [PMC5647802](https://pmc.ncbi.nlm.nih.gov/articles/PMC5647802)
- **[EXP]** Weinstein, Zougkou & Paulmann 2018: autonomy support had higher mean pitch than controlling, no difference in pitch range; listeners reported higher well-being and prosocial intention after supportive tones. — [APA](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fxhp0000502), [Essex](https://repository.essex.ac.uk/20741/)
- **[EXP]** Vrijders et al. 2024: **voice quality is the most critical parameter** separating the two. — [PDF](https://selfdeterminationtheory.org/wp-content/uploads/2024/07/2024_VrijdersWeinsteinPaulmannEtAL_Prosody.pdf)
- Conflict: across studies the pitch difference is higher, lower or non-significant. — [Essex](https://repository.essex.ac.uk/38504/1/MOT-2023-0810_R3.pdf)
- **[CORR]** Motivational interviewing: high therapist pitch and energy go with *lower* empathy ratings. — [USC](https://sail.usc.edu/publications/files/d91f432cf09299023482dea6f1690c7523ff.pdf), [arXiv](https://arxiv.org/pdf/2203.13127)
- **[ACOUSTIC]** Cheering at long-distance races: more motivational speech has a higher but less variable rate, higher and more variable F0, higher intensity; names were spoken more slowly. — [PMC12743243](https://pmc.ncbi.nlm.nih.gov/articles/PMC12743243/)
- **[ACOUSTIC]** Indoor cycling: instructors' prosody synchronised with pedalling during exercise. — [CORE](https://pdf.core.ac.uk/corefilesystem/pdf/601/20074965.pdf)
- **[EXP]** Live encouragement above conversational volume improved sprint performance and affect. — [Sports 2024](https://doi.org/10.3390/sports12040108). Large effect reported in an 8-minute time trial (r=0.87). — [Frontiers](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1360717/full). Live instructors, not recordings.
- **[ACOUSTIC]** Charisma: rate and pause duration relate mostly to perceived competence; pitch range and emphatic accents to passion. — [Niebuhr et al.](https://www.researchgate.net/publication/303810249_Charisma_in_business_speeches_--_A_contrastive_acoustic-prosodic_analysis_of_Steve_Jobs_and_Mark_Zuckerberg)

### Inferences
- Coaching: conversational tempo, mid-low energy, relaxed voice, then real silence.
- Running push: energy from pitch and rhythm, never from harshness.

### Gaps
- No acoustic study of life-coaching sessions; the empathy evidence is from motivational interviewing.

## 3. Human vs synthetic; gender, age, choice

### Takeaway
Old synthetic voices lost clearly to human; modern or personalised ones come close. Female voices rated slightly higher; the listener's gender did not matter. **Offer at least two voices.**

### Cited Findings
- **[EXP]** Human voice rated more enjoyable, useful and relaxing than synthetic; the usefulness gap was larger for the female synthetic voice. The synthetic voices were old Mac voices (Alex, Samantha). — [The Effects of Voice Qualities in Mindfulness Meditation Apps](https://www.researchgate.net/publication/365313847_The_effects_of_voice_qualities_in_mindfulness_meditation_apps_on_enjoyment_relaxation_state_and_perceived_usefulness)
- **[EXP]** The best human therapist voice beat all TTS voices, but **user-personalised TTS was rated almost as well as human** and better than non-personalised. — [arXiv 2401.03581](https://arxiv.org/html/2401.03581v1)
- **[EXP]** 2025: exercises in trained AI voices were indistinguishable from human ones in a categorisation task; realistic voices rated better than mechanical. — [Scientific Reports](https://www.nature.com/articles/s41598-025-21290-1)
- **[EXP]** 138 participants: female voice M=3.08, male M=2.71; listener gender had no effect. — [Springer](https://link.springer.com/article/10.1007/s12671-023-02264-8). Secondary summary: male preferred at fast pace, female at medium. — [invitemindfulness](https://invitemindfulness.com/qualities-of-guided-meditation-recordings-systematically-analyzed/)
- UC Irvine thesis: 44.4% preferred female voices. — [eScholarship](https://escholarship.org/uc/item/06h7g1p7)

### Inferences
- Letting users choose/tune has value in itself: voice, amount of talk, tempo.

### Gaps
- Outcomes are self-ratings, not physiology. Nothing on voice age or on Hebrew listeners.

## 4. How much to talk

### Takeaway
No study found isolates the silence ratio. Structure helps novices. MOVA's regular walks talk only 4-10% of the time.

### Cited Findings
- **[RCT]** 2026: 137 novices, 8 weeks: a guided programme (n=69) beat unguided silent practice (n=68) on all psychometric measures; guidance is bundled with other content. — [Frontiers](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1833806/full)
- **[EXP]** 35 novices, static and kinetic meditation, 10 min guided + 10 min unguided: higher heart rate in guided parts, attributed to the effort of processing instructions. — [PMC12392108](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12392108/)
- Hobbyist measurement, about 8 years old: 1,607 Headspace files, average 43.77% silence (below -50 dB). — [GitHub](https://github.com/theriley106/Headspace-Bandwidth-Reducer)
- **[PRACT]** 10-min script about 600-750 *English* words. — [hellohilite](https://www.hellohilite.com/learn/guides/how-many-words-is-a-10-minute-guided-meditation). Vendor guides cite 80-110 English wpm, 5-10 s between lines, long pauses 20-30 s or more. — [melobleep](https://melobleep.com/blog/guided-meditation-script), [openmeadow](https://openmeadow.ai/script-format) (which page gave which figure was not clear)

**[MEASURED] MOVA today** (Or; stage clips only, excl. pace and anchor cues):

| Group | Clips | Hebrew words | Talk seconds | Share at 20 / 30 / 45 min |
|---|---|---|---|---|
| 9 regular journeys | 6 | 112-134 | 100-126 | 8-10.5% / 6-7% / 4-5% |
| 5 coaching walks | 10 | 145-173 | 133-153 | 11-13% / 7-8.5% / 5-6% |
| guide, guide2, deep | 15-16 | 284-340 | 269-329 | 22-27% / 15-18% / 10-12% |

### Inferences [DESIGN]
- The stage script does not grow with session length; scale the *number* of cues with minutes.
- User levels: Guided 20-30%, Light 10-15%, Quiet 3-6%.
- Taper inside a session: about 50% of words in the first third, 30% in the middle, 20% at the end. Across a course: about 25% in week 1 down to 8-10% by week 8.
- Word budget at 60 net wpm, 30-min walk: 10% = 180 Hebrew words, 20% = 360, 30% = 540.
- One idea per block, 15-25 words, 40 at most.

### Gaps
- No verified talk-share data for Calm, Waking Up, Insight Timer, Plum Village, Nike Run Club, Peloton or Zombies, Run!.

## 5. Hebrew vs English tempo

### Takeaway
Normal adult Hebrew is about 154 wpm. **Multiply English wpm and word budgets by about 0.75.**

### Cited Findings
- **[ACOUSTIC]** Adult Hebrew: 5.60 syll/s and 154.11 wpm speaking; 6.26 syll/s and 175.70 wpm articulation. — [Amir](https://www.researchgate.net/publication/303859712_Speaking_Rate_among_Adult_Hebrew_Speakers_A_Preliminary_Observation)
- Hebrew newscasters: 5.90 syll/s speaking, 6.42 articulation. — [ResearchGate](https://www.researchgate.net/publication/259828609_Speaking_Rate_among_Professional_Radio_Newscasters_Hebrew_Speakers)
- **[PRACT]** Same text: about 4,000 English words, 3,000 Hebrew. — [ProZ](https://www.proz.com/forum/translation_theory_and_practice/319951-word_count_in_hebrew.html). English about 30% longer than Hebrew. — [AnyCount](https://www.anycount.com/word-count-facts/what-count-units-do-translators-use-to-bill-for-translation-projects-in-different-countries/)

### Inferences
- About 2.18 syllables per Hebrew word (5.60 × 60 / 154.11).
- English 80-110 wpm ≈ Hebrew 60-83. English 600-750 words per 10 min ≈ Hebrew 450-560.
- Or articulates at 110-121 wpm, about 65% of normal Hebrew articulation. Do not slow it further; add pauses.

### Gaps
- No study of preferred listening rate for Hebrew meditation.

## 6. MOVA's current voices, measured

### Takeaway
Or has a credible meditation delivery, but it is **practically identical in every session type**: energy, coaching and night share the same pitch, softness and near-same tempo. This is the clearest improvement available.

### Cited Findings
**[MEASURED]** Files in `assets/voice/`. Praat F0 75-450 Hz; pauses ≥0.2 s at 35 dB below the clip's 95th percentile; BS.1770 loudness; medians across clips. Non-Or rows are samples of up to 60 clips with 6+ words.

| Set | n | Net / artic wpm | Pause % | Median pause | F0 | Range | LUFS |
|---|---|---|---|---|---|---|---|
| Or: all non-coaching walk clips (incl. anchors) | 114 | 62 / 115 | 46% | 1.30 s (max 3.0) | 149.5 Hz | 5.9 st | -16.6 |
| Or: energy + joy | 12 | 62 / 114 | 46% | 1.48 s | 151.8 | 6.4 | -16.7 |
| Or: release + heal + presence | 18 | 61 / 114 | 47% | 1.55 s | 148.6 | 6.2 | -16.5 |
| Or: coaching | 50 | 67 / 121 | 44% | 1.42 s | 149.2 | 6.2 | -16.8 |
| Or: seated morning/night | 20 | 56 / 110 | 49% | 1.63 s | 149.9 | 6.2 | -16.3 |
| Or: pace cues | 4 | 86 / 126 | 32% | 1.12 s | 149.4 | 5.2 | -17.3 |
| Yael (yoga) | 45 | 97 / 118 | 18% | 0.56 s | 187 | 10.6 | -18.2 |
| Mei (tai chi) | 60 | 93 / 111 | 15% | 0.44 s | 166 | 11.6 | -18.6 |
| Tamar (mobility) | 60 | 115 / 142 | 19% | 0.54 s | 187 | 12.3 | -18.8 |
| Shira (walk/run) | 45 | 118 / 133 | 11% | 0.40 s | 226 | 13.6 | -18.3 |
| Guy (run) | 32 | 122 / 129 | 6% | 0.29 s | 176* | 13.5 | -18.5 |
| Ori (gym) | 60 | 137 / 163 | 16% | 0.53 s | 110 | 10.5 | -18.4 |
| Noa (gym) | 60 | 117 / 132 | 11% | 0.44 s | 169 | 14.1 | -19.3 |

*High for a male voice; not checked for octave errors.
- Likely cause: `tools/voice_manifest.mjs` prefixes **every** Or line with `[calm] [slowly]`, and `tools/gen_voice.mjs` uses one setting (eleven_v3, stability 0.5, similarity 0.8).
- `js/coach/music.js`: FULL 0.42, DUCK 0.13, i.e. 10.2 dB of ducking. If tracks sit near the -18 LUFS target in `tools/gen_music.sh`, speech is about **18 LU** above ducked music and about 8 LU above music between lines (calculated, not measured on the tracks).
- Or is about 2 LU louder than the other coaches, and the seated/night clips are the loudest Or set.

### Inferences
- Remove `[calm] [slowly]` from energy and joy; make night clips quieter over time.

### Gaps
- No listener test: the values describe delivery, not quality.

## 7. Language craft in Hebrew

### Takeaway
Invite, don't command. MOVA's impersonal plural present (הולכים, נושמים) solves gender and is invitational at once; keep it.

### Cited Findings
- **[PRACT]** Treleaven's checklist: invitations rather than declarations; options for eyes open/closed and posture. — [checklist](https://pepper-mt.oise.utoronto.ca/data/note/811704/David%20Treleaven%20Trauma-Sensitive%20Mindfulness%20Checklist.pdf). Bangor: "highly invitational style", a range of anchors. — [Bangor](https://bangor.ac.uk/centre-for-mindfulness/audio)
- **[EXP]** Ben-Gurion University: plural address (ענו) gave the best maths results for women and did not hurt men. — [BGU](https://in.bgu.ac.il/gender-equity/SiteAssets/Pages/research/gender-writing.pdf)
- **[PRACT]** Plural: direct, less personal; neutral: clean, may feel cold; user choice: most accurate, more upkeep. — [webdesk](https://webdesk.co.il/gender-inclusive-hebrew-ui/). Google Israel moved help pages from masculine singular to plural. — [microcopy](https://www.microcopy.co.il/post/google-israel)

### Inferences [DESIGN]
- Default: "שמים לב לכף הרגל", "אפשר ל…", "אם נעים, …". Personal address only in opening, closing and coaching questions, with M/F recordings.
- Gender-free coaching questions: "מה באמת חשוב כאן?", "איזה צעד קטן אפשרי היום?".
- Avoid: צריך, חייבים, תירגעו!, "אל תחשבו על…", healing promises. Prefer "אפשר לתת לכתפיים לרדת", "ואם לא, גם זה בסדר".
- Loving-kindness: "שאהיה בריא/ה" is gendered; use "שיהיה בי שקט", "שיהיה לי טוב".
- Safety lines are the exception: short and direct, "עוצרים. כביש."

### Gaps
- No controlled test of invitation vs command, and no survey of how Israeli meditation apps handle gender.

## 8. Outdoor mix, ducking, timing, safety

### Takeaway
Voice about -16 LUFS, peak ≤ -1 dBTP; music 15-20 LU below while speaking, 7-10 LU below between lines.

### Cited Findings
- **[secondary]** Apple Podcasts about -16 LKFS ±1 dB, true peak ≤ -1 dBFS; AES TD1008 -18 LUFS for speech, -16 for music. — [TD1008 summary](https://www.soundeducation.fm/specs/aes-td1008/), [forasoft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026)
- Literature minimum speech-over-background 7-10 LU, subjective. — [arXiv](https://arxiv.org/pdf/2102.09959). Preference varies widely (IQR 5.7 LU). — [arXiv](https://arxiv.org/pdf/2305.19100)
- **[EXP]** Noise over headphones: comfortable outdoor listening at S/N(A) about 6.8 dB. — [DiVA](http://www.diva-portal.org/smash/get/diva2:661988/FULLTEXT02.pdf). Full sentence intelligibility needs 15-18 dBA. — [INCE](https://ince.publisher.ingentaconnect.com/contentone/ince/incecp/2010/00002010/00000010/art00051?crawler=true)
- Good outdoor intelligibility up to about 60 dB(A) traffic with normal hearing, below 50 with impaired hearing. — [Aniansson 1983](https://ui.adsabs.harvard.edu/abs/1983JSV....90..341A/abstract)
- **[EXP]** Bone conduction, and one-ear listening, helped situation awareness in a simulated roadway. — [Georgia Tech](https://repository.gatech.edu/entities/publication/a135e8b0-33d8-43ec-9230-303064324bff). Bone-conduction devices with non-lyrical music gave faster siren detection. — [US DOT](https://rosap.ntl.bts.gov/view/dot/79339)
- Tone-to-message pause of at least 140 ms (old military report, poor OCR). — [DTIC](https://apps.dtic.mil/sti/pdfs/ADA145469.pdf). Earcon before a voice warning improved driver response; no more than 3 repeats. — [FRA](https://railroads.dot.gov/sites/fra.dot.gov/files/2022-02/In-Vehicle%20Auditory%20Lit%20Review.pdf)

### Inferences [DESIGN]
- Master: walk/run -16 ±1 LUFS; night -18 falling to -22; coaches matched within 1 LU. Compression 2-3:1, loudness range ≤6 LU outdoors. High-pass 80-100 Hz, small lift at 2-4 kHz, de-ess.
- Ducking starts 300-500 ms before speech; hold 500 ms; release 1.5-3 s (meditation), 0.6-1 s (running). Keep MOVA's present gap; add a music slider.
- Lead-in tone 200-400 ms + 300-500 ms gap, only after more than about 90 s without speech or before a safety cue.
- Queue: safety > stage change > pace > guidance > encouragement. Only safety may interrupt. At least 20 s between unrelated cues. Drop cues older than 10 s. No speech from 60 m before to 20 m after a known crossing/turn. No question in the last 30 s of a stage.
- Recommend open-ear or transparency mode; no closed-eyes instruction while walking.

### Gaps
- No study found on noise-cancelling headphones and walkers, or on wind and earbud intelligibility.

## 9. Hebrew TTS production

### Takeaway
ElevenLabs remains the practical choice: Hebrew is listed for v3 and the newer **v4**. Neither accepts SSML breaks, so exact silences must be built by the editor/player. Google Chirp 3 HD has no pause or pronunciation control in Hebrew; Azure's Hebrew voices have no styles.

### Cited Findings
- **[DOC]** Hebrew listed for v3 (74 languages) and v4 (90+). — [languages](https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support), [v4](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4)
- **[DOC]** v3 and v4 do not support SSML break tags; pacing comes from audio tags, ellipses and structure; v4 follows tags more reliably. — [best practices](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices)
- **[DOC]** Speed unavailable for v3. — [product guide](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech). v4 uses only stability and similarity_boost (plus clone_strength for fine-tuned clones). — [ElevenLabs GitHub](https://github.com/elevenlabs/skills/blob/main/text-to-speech/references/voice-settings.md)
- **[PRACT]** `[pause]` / `[long pause]` come from third parties, not confirmed in official docs; exact length must be added after export; at most one tag per sentence. — [morphic](https://morphic.com/resources/how-to/eleven-v4-guide), [pipe2](https://pipe2.ai/articles/eleven-v4-prompt-guide)
- **[PRACT]** v4 accepts inline IPA between slashes. — [dev.to](https://dev.to/aiinnovationstudio/elevenlabs-eleven-v4-pronunciation-guide-inline-ipa-three-dictionary-locators-and-audio-tags-3nh)
- **[DOC]** Chirp 3 HD: he-IL voices exist, but pause control and custom pronunciations exclude he-IL; pace control works. — [Google](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- **[DOC]** Gemini 3.8 Flash TTS and Flash-Lite TTS list Hebrew. — [Gemini API](https://ai.google.dev/gemini-api/docs/generate-content/speech-generation)
- **[DOC]** Azure: he-IL-HilaNeural, he-IL-AvriNeural, he-IL-Hila:DragonLatestNeural; no styles or roles. — [Microsoft](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support)
- **[EXP]** Standard nikud does not settle stress or loanwords; Phonikud placed stress correctly in 76% of challenging words. — [Phonikud](https://lacuna.tiptreesystems.com/work/phonikud-hebrew-grapheme-to-phoneme-conversion-for-real-time-text-to-speech/wrk_8b5f3afd4bbc61261f5b2ddc1785861d). Typical errors of open Hebrew models: misplaced stress, over-formal conjunctions, inserted sounds. — [ReNikud](https://arxiv.org/pdf/2606.20179)

### Inferences: production recipe [DESIGN]
1. Replace the single `[calm] [slowly]` with one direction profile per session type (table B).
2. Use `...` for pauses up to 2-3 s (longest measured in Or: 3.0 s). Longer silence is inserted by the player, so it can stretch with length, pace and turns.
3. Small post-processing only: tempo 0.92-1.08, pitch ±1 st.
4. Nikud only on words actually misread (MOVA's method); test v4 IPA for stubborn words.
5. QA: (a) speech-to-text back-check (`verify_voice.py`, `voice_audit.py`); (b) human ear for stress and homographs, which transcription can miss; (c) acoustic gate: artic wpm, F0, range, pauses and LUFS must fall in the row of table A; (d) loudness match ±1 LU; (e) listen on a real street with open-ear headphones; (f) blind A/B with 5-10 users.
6. Audition the same 10 lines on v3 and v4 before switching. `tools/fix_voice.py` already tries v4 for failed clips, so repaired clips may mix models.

### Gaps
- No source found on OpenAI TTS quality in Hebrew. No independent Hebrew comparison of ElevenLabs v4, Gemini 3.8 and Azure. v4's 10,000-character limit appears only on third-party pages. Launch status of Gemini 3.8 TTS not confirmed.
