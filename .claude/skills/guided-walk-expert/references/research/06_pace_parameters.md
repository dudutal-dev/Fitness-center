> Working research notes, December 2026. Much of the material comes from search extracts and abstracts rather than full texts; open the source before quoting it. Numbers marked as design are recommendations. **On any conflict, `assets/catalog.json` wins.**

# Walking and running parameters, and real-time pace coaching rules

Labels: **[E]** = evidence (study / official data) · **[C]** = convention or product practice · **[D]** = design recommendation derived here (not published).
**Source caveat:** page fetching was blocked in this session (every direct fetch failed: pacompendium.com, PMC, support.apple.com, support.runna.com). All cited facts come from search-result extracts and abstracts of the linked pages, not from full texts. Items that were not visible in a result are under Gaps. Conversions between m/s, mph, km/h and min/km are arithmetic done here.

## 1. Walking and running intensity: cadence, speed, METs, heart rate, RPE

### Takeaway
Cadence is the best simple intensity marker for walking: about 100 spm = moderate (3 METs), about 130 spm = vigorous (6 METs). Real outdoor "usual" walking is already about 117 spm / 4.7 km/h and "fast" about 127 spm / 6.2 km/h. Above about 7.2 km/h most people prefer to run.

### Cited Findings
**Cadence [E]**
- Ages 21–40: 100 spm (moderate, 3 METs) and 130 spm (vigorous, 6 METs) — [CADENCE-Adults 21–40](https://pmc.ncbi.nlm.nih.gov/articles/PMC6337834)
- Ages 41–60: same values, 100 / 130 — [CADENCE-Adults 41–60](https://pmc.ncbi.nlm.nih.gov/articles/PMC7654058)
- Ages 61–85: 100 / 110 / 120 spm = 3 / 4 / 5 METs; only 6 of 98 participants reached 6 METs, so no vigorous threshold was set — [CADENCE-Adults 61–85](https://ijbnpa.biomedcentral.com/track/pdf/10.1186/s12966-021-01199-4). A later paper calls 130 spm a "defensible" vigorous threshold for this group, hard to confirm — [PMC10688086](https://pmc.ncbi.nlm.nih.gov/articles/PMC10688086)
- *Relative* intensity (by % of own capacity), ages 21–60, by decade (21–30, 31–40, 41–50, 51–60): moderate 120 / 120 / 115 / 110 spm; vigorous 135 / 130 / 125 / 120 spm — [CADENCE-Adults relative intensity](https://link.springer.com/10.1186/s12966-021-01096-w). So for a fit young adult 100 spm is moderate on the absolute scale but feels light.
- 100 spm is roughly 2.7 mph (4.3 km/h) — [Harvard Health](https://www.health.harvard.edu/heart-health/walk-this-way)

**Outdoor walking speeds of healthy adults (35 studies, 14,015 adults) [E]** — [Murtagh et al., Sports Medicine](https://pubmed.ncbi.nlm.nih.gov/33030707/)

| Instruction given | m/s (95% CI) | km/h | min/km | Cadence |
|---|---|---|---|---|
| Slow | 0.82 (0.77–0.86) | 3.0 | 20:20 | – |
| Usual | 1.31 (1.27–1.35) | 4.7 | 12:43 | 117 spm |
| Medium | 1.47 (1.44–1.49) | 5.3 | 11:20 | – |
| Fast | 1.72 (1.64–1.81) | 6.2 | 9:41 | 127 spm |
| "Maximal" | 1.62 (1.45–1.79) | 5.8 | 10:17 | – |

(The "maximal" mean is lower than "fast": different studies contribute to each row.) In one study of inactive adults self-selected "brisk" was 124 ± 8 spm — [PMC5387837 / related review results](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5387837/).

**Comfortable speed by age and sex [E]**
- Meta-analysis, 41 articles, 23,111 subjects: highest mean men 40–49 = 143.4 cm/s (5.2 km/h, 11:37/km); lowest women 80–99 = 94.3 cm/s (3.4 km/h, 17:40/km) — [Bohannon & Andrews 2011](https://pubmed.ncbi.nlm.nih.gov/21820535/)
- Table endpoints: men 1.36 m/s at 20–29 (4.9 km/h) to 0.97 at 80–99 (3.5 km/h); women 1.34 (4.8 km/h) to 0.94 (3.4 km/h) — [Univ. of Toronto iWalk guide](https://www.physicaltherapy.utoronto.ca/sites/default/files/assets/files/11walking-speed-age-and-sex-specific-normative-values-final.pdf)

**METs, 2024 Adult Compendium [E]**

| Activity | mph | km/h | min/km | MET | Code | Source |
|---|---|---|---|---|---|---|
| Strolling, very slow | <2.0 | <3.2 | >18:38 | 2.3 | 17151 | [Compendium 2024](https://pacompendium.com/walking/) |
| Walking, firm level | 2.5 | 4.0 | 14:55 | 3.0 | 17170 | [Compendium 2024 PDF](https://pacompendium.com/wp-content/uploads/2025/02/1_2024-adult-compendium_1_2024.pdf) |
| Moderate pace | 2.8–3.4 | 4.5–5.5 | 13:19–10:58 | 3.8 (third-party value; the code's existence is official) | 17190 | [calculator](https://calorique.io/faq/met-values-walking-running-cycling-by-pace/) |
| Brisk, for exercise | 3.5–3.9 | 5.6–6.3 | 10:39–9:33 | 4.8 | 17200 | [Compendium 2024 PDF](https://pacompendium.com/wp-content/uploads/2025/02/1_2024-adult-compendium_1_2024.pdf) |
| Very brisk | 4.0–4.4 | 6.4–7.1 | 9:19–8:28 | 5.5 (third-party) | 17220 | [calculator](https://calorique.io/faq/met-values-walking-running-cycling-by-pace/) |
| Very, very brisk | 4.5–4.9 | 7.2–7.9 | 8:17–7:36 | 7.0 | 17230 | [Compendium 2024](https://pacompendium.com/walking/) |
| Uphill 1–5% grade, moderate–brisk, no load | – | – | – | 5.3 | 17034 | [Compendium 2024 guide](https://pacompendium.com/wp-content/uploads/2025/02/4_2024_adult-compendium-tracking-guide-1-2024.pdf) |
| Downhill | 2.5 | 4.0 | 14:55 | 3.3 | 17180 | [Compendium 2024](https://pacompendium.com/walking/) |
| Running | 4.3–4.8 | 6.9–7.7 | 8:40–7:46 | 7.8 | 12029 | [Compendium 2024 PDF](https://pacompendium.com/wp-content/uploads/2025/02/1_2024-adult-compendium_1_2024.pdf) |
| Running | 5.0–5.2 | 8.0–8.4 | 7:27–7:10 | 8.5 | 12030 | same |
| Running | 6.0–6.3 | 9.7–10.1 | 6:13–5:55 | 9.3 | 12050 | [Compendium running page](https://pacompendium.com/running/) |
| Running | 7.0 | 11.3 | 5:20 | 11.0 | 12070 | [third-party extract](https://calorique.io/faq/met-values-walking-running-cycling-by-pace/) |
| Running | 8.0 | 12.9 | 4:40 | 12.0 | 12090 | [Compendium tracking guide](https://pacompendium.com/wp-content/uploads/2024/01/2024-adult-compendium-tracking-guide_1-2024.pdf) |
| Running | 10.0 | 16.1 | 3:44 | 14.8 | 12120 | [Compendium PDF](https://pacompendium.com/wp-content/uploads/2024/03/1_2024-adult-compendium_1_2024.pdf) |

The Adult Compendium is for ages 19–59; there is a separate Older Adult Compendium with other values — [PubMed 38242596](https://pubmed.ncbi.nlm.nih.gov/38242596/), [Older Adult Compendium](https://pacompendium.com/older-adult-compendium/)

**Walk-to-run transition [E]**
- Preferred transition 7.2 km/h (2.0 m/s) in non-runners, 7.4 km/h in runners, not dependent on aerobic capacity — [Med Sci Sports Exerc 2005](https://pubmed.ncbi.nlm.nih.gov/16286854/)
- Overground it is gradual: walk-run mixtures at average speeds 1.9–3.0 m/s (6.8–10.8 km/h) — [preprint, Baker et al. 2025](https://arxiv.org/html/2501.00720v3)

**Meditative walking speed**
- No study with a measured speed or cadence was found. Qualitatively: in MBSR it is done extremely slowly, though it can be practised at any speed — [Mindful.org](https://www.mindful.org/walking-meditation/); 10–15 steps along a lane, then pause and breathe — [Greater Good in Action, Berkeley](https://ggia.berkeley.edu/practice/walking_meditation%C2%A0/)

**Heart rate, RPE, talk test**
- HRmax = 208 − 0.7 × age (Tanaka) — [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise-intensity/art-20046887) [E]
- Moderate = 40–59% HRR, about 64–76% HRmax, RPE 12–13 (Borg 6–20). Vigorous = 60–89% HRR, about 77–93% HRmax (upper value garbled in the extract), RPE 14–17 — [ACSM table via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10310950/table/tbl1) [C, expert standard]
- On a 0/1–10 scale moderate = 4–6, vigorous = 7–9 — [Manitoba Education](https://www.edu.gov.mb.ca/k12/cur/physhlth/docs/poster.pdf) [C]
- Karvonen: target = (HRmax − HRrest) × % + HRrest. Same person, different answers: age 30, resting 70: moderate = 117–140 bpm by HRR (search summary calculation; by strict arithmetic 40% HRR of 117 = 47 + 70 = 117, 59% = 139) — [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise-intensity/art-20046887)
- Thresholds: three-domain model with VT1/LT1 and VT2/LT2; no standard criteria for zones; typical "Zone 2" 72–82% HRmax with wide individual variation — [Sports Med Open 2023](https://link.springer.com/10.1186/s40798-023-00607-2), [Zone 2 review 2025](https://pubmed.ncbi.nlm.nih.gov/40225831/) [E]
- Talk test: "yes / yes, but… / no" tracks VT and the respiratory compensation point — [Foster et al. 2018](https://hrcak.srce.hr/file/284311); talk test and RPE are valid for both thresholds — [Sports Medicine 2022 review](https://link.springer.com/article/10.1007/s40279-022-01690-3). Counter-evidence: one 15-person study found talk-test values above VT and closer to lactate threshold — [PubMed 21774751](https://pubmed.ncbi.nlm.nih.gov/21774751/)

**Volume guidelines [E]**
- WHO 2020: 150–300 min/week moderate or 75–150 min vigorous, or a mix; age 65+: multicomponent balance and strength work on 3+ days — [WHO guideline paper](https://pmc.ncbi.nlm.nih.gov/articles/7719906/)
- 7,000 vs 2,000 steps/day: 47% lower all-cause mortality (HR 0.53, 95% CI 0.46–0.60); inflection at about 5,000–7,000 — [Ding et al., Lancet Public Health 2025](https://pubmed.ncbi.nlm.nih.gov/40713949/)
- Plateau 6,000–8,000 steps for age 60+, 8,000–10,000 under 60 — [Paluch et al. 2022](https://pubmed.ncbi.nlm.nih.gov/35247352/)

### Inferences
**Suggested zone table for the app [D]** (combine the above; personalise by a baseline walk)

| Zone | Walk km/h (min/km) | spm | RPE 0–10 | Talk test | % HRR |
|---|---|---|---|---|---|
| W0 Formal meditative | 0.5–2 (no pace shown) | <60 | 1 | silence by choice | not used |
| W1 Mindful / recovery | 2.5–4.0 (24:00–15:00) | 70–100 | 2 | sing | <30 |
| W2 Easy | 4.0–5.0 (15:00–12:00) | 95–115 | 3 | full conversation | 30–40 |
| W3 Brisk | 5.0–6.2 (12:00–9:40) | 110–125 | 4–5 | talk, not sing | 40–59 |
| W4 Power / fast interval | 6.0–7.2 (10:00–8:20) | 125–140 | 6–7 | a few words | 60–80 |
| R1 Easy run | from ~7 km/h, by talk test | personal | 3–4 | full sentences | below VT1 |
| R2 Tempo | personal | personal | 6–7 | short phrases | between thresholds |
| R3 Intervals | personal | personal | 8–9 | single words | above VT2 |

- W0 and W1 numbers and the R-row RPE values are design choices, not measured evidence.
- Do not prescribe walking faster than ~7 km/h; at that point offer "a light jog is fine too".
- MOVA's current targets (brisk 5.5 / 6.0 / 6.5 km/h, power 6.0 / 6.5 / 7.0 by level) sit from just above the population "medium" to above "fast". Level-1 brisk 5.5 km/h exceeds the comfortable speed of every age group and will read "too slow" for many older users. A personal baseline is better (section 5).

### Gaps
- 2024 MET values for codes 17190, 17220 and 12070 were seen only on a third-party site; verify on pacompendium.com. No jog/walk combination code was found.
- The full Bohannon decade table was not visible, only the endpoints.
- Verify the 93% HRmax upper bound for vigorous.

## 2. Programming: intervals, run-walk, Couch-to-5K, distribution, progression

### Takeaway
Interval walking (3 min fast / 3 min slow, ×5, 4+ days/week) is the best-supported structured walk. For running, the best-supported guard-rail is on the *single session*: do not exceed the longest run of the last 30 days by more than 10%. The weekly 10% rule has not been shown to prevent injury.

### Cited Findings
- **IWT protocol [E]:** 5+ sets of 3 min at ≥70% of peak aerobic capacity for walking and 3 min at ~40%, 4+ days/week. Result in the interval group: isometric knee extension +13%, flexion +17%, larger fall in resting systolic pressure than continuous walking — [Nemoto 2007](https://pubmed.ncbi.nlm.nih.gov/17605959/), [full text](https://soar-ir.repo.nii.ac.jp/record/4031/files/mcpNemoto.pdf). VO2peak about +10% — [group's later review](https://pmc.ncbi.nlm.nih.gov/articles/PMC2805369)
- **Masuki 2019 [E]:** VO2peak +14%, lifestyle-disease score −17%; fast-walking time is the key determinant; gains plateau above ~50 min of fast walking per week — [PubMed 31477320](https://pubmed.ncbi.nlm.nih.gov/31477320/), [press release](https://www.eurekalert.org/pub_releases/2019-11/su-qoq110119.php). A later review reports +15% and ~20% in 8,700+ people over 5 months — [J Phys Fitness Sports Med](https://www.jstage.jst.go.jp/article/jpfsm/10/3/10_139/_article). Same research group; largely estimated VO2peak.
- **Type 2 diabetes RCT [E]:** VO2max +16.1 ± 3.7% with interval walking, no change with energy-matched continuous walking (12 per group) — [Karstoft 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3554285)
- **Run-walk [E]:** Randomised marathon trial (n=42): 4:14 run/walk vs 4:08 run-only (p=0.377), less muscle pain and fatigue (p=0.006), no reduction in cardiac strain — [Hottenrott](https://pubmed.ncbi.nlm.nih.gov/25467199/). Walk break: 1 min every 1.5 miles — [NBC](https://www.nbcnews.com/news/amp/wbna56811438). Galloway-style ratios (2:1 min for beginners; 6:1–9:1 faster) — [RunnersConnect](https://runnersconnect.net/galloway-run-walk-run/) [C]
- **NHS Couch to 5K [C]:** week 1 = 1 min run / 1:30 walk ×7, final 1-min run, 5-min cool-down walk, 28:30 in total — [NHS](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan); 3 runs/week with rest days between — [NHS](https://www.nhs.uk/live-well/exercise/get-running-with-couch-to-5k/). Drop-out was linked to musculoskeletal injury and progressive design — [IJERPH 2023, n=110](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10487403/)
- **Polarised / 80-20 [E, mixed]:** meta-analysis: polarised better for VO2peak, not for other endurance surrogates; benefit mostly in blocks under 12 weeks — [Oliveira 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11329428). In recreational marathoners polarised −11.3 vs pyramidal −8.7 min, novices did better on pyramidal — [16-week RCT](https://pmc.ncbi.nlm.nih.gov/articles/PMC12644540). In 10K recreational runners no significant difference — [2014 RCT](https://pubmed.ncbi.nlm.nih.gov/23752040/)
- **Weekly 10% rule [E]:** RCT, 532 novices: 20.8% vs 20.3% injured, no benefit from graded 10% programme — [Buist 2008](https://research.rug.nl/en/publications/no-effect-of-a-graded-training-program-on-the-number-of-running-r/). In 874 novices no significant difference across <10 / 10–30 / >30% weekly progression; >30% vs <10% HR 1.59 (0.96–2.66, p=0.07) — [Nielsen 2014](https://vbn.aau.dk/da/publications/excessive-progression-in-weekly-running-distance-and-risk-of-runn)
- **Single-session spike [E]:** 5,205 runners, 588,071 sessions, 18 months, 35% injured. Versus longest run in prior 30 days, injury rate rises once >10% longer: small spike HR 1.64, moderate 1.52, large 2.28; weekly ratios (ACWR) not associated with higher rates — [Frandsen et al., BJSM 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110), [BJSM blog](https://blogs.bmj.com/bjsm/?p=11751). Observational, self-reported injury, partly Garmin-funded.
- **Injury rate by experience [E]:** 17.8 per 1,000 h in novices vs 7.7 in recreational runners — [Videbæk 2015](https://pubmed.ncbi.nlm.nih.gov/25951917/)

### Inferences
**Session templates [D]** (warm-up 5 min, cool-down 5 min unless noted)

| Session | Main set | Target | Who |
|---|---|---|---|
| Easy walk | 20–45 min | W2 | all |
| Brisk walk | 20–45 min | W3 | base |
| IWT | beginner 3× (1 min W4 / 2 min W2) → 5× (3/3) | RPE 6–7 / 3 | 2–4 per week; ~50 fast min/week is enough |
| Long walk | +10–15% on the longest recent | W2–W3 | weekly |
| Run-walk | 1:00/1:30 ×8 → 2:1 → 4:1 | run part by talk test | new runners |
| Easy run | 20–45 min | R1 | most weekly running time |
| Tempo | 2×8–10 min | R2 | regular runners |

- Running guard-rail: `maxDistance = 1.10 × longest run in the last 30 days`. When a run reaches it: "You have reached your longest distance this month. This is a good place to finish."
- Running recommendation: include it as an optional second level (run-walk and easy run). It suits rhythm/breath-anchored and music sessions at R1. Reflective coaching and formal meditation should stay with walking, because attention and speech are free there and novice running injury rates are high.
- Do not mix IWT fast sections with meditation content: put guidance in the slow three minutes, only short cues in the fast ones.

### Gaps
- No km/h or spm value for the IWT fast phase was found; trials set it by % VO2peak. Use RPE/HR/personal baseline.
- No evidence was searched or found for deload weeks, warm-up length or cool-down benefits; treat as convention (MOVA uses 3 build weeks + 1 week at 75%).
- No direct walking-vs-running injury comparison found.

## 3. Feedback science: how often to speak, and how

### Takeaway
Speak only when error leaves a band, speak less as the person settles, and phrase it as an invitation. The bandwidth/guidance idea is well known but contested; no study gives the ideal number of seconds between pace cues, so all interval values below are design choices.

### Cited Findings
- **Guidance hypothesis [E, disputed]:** frequent feedback creates dependence and hurts retention once it is removed; bandwidth feedback speaks only when error exceeds a tolerated range. Good support in simple skills, mixed in complex ones — [gymnastics bandwidth study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3796837); "still controversy" — [Sensors 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933749)
- **Attentional focus and economy [E, small samples]:** in trained runners external focus gave lowest oxygen cost, then movement, and breathing the worst — [Schücker 2009](https://pubmed.ncbi.nlm.nih.gov/19787539). In 32 runners, focus on breathing or on running movement raised VO2; focus on overall body feeling equalled control — [Schücker 2014](https://cris.uni-muenster.de/portal/en/publication/16689056) (which of the two Münster records matches was not checked). External condition was a video, so the effect may be visual — [Frontiers 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6425868)
- **External focus generally:** meta-analyses favour external over internal — [Chua 2021](https://digitalscholarship.unlv.edu/kns_fac_articles/424); contradicted by a robust Bayesian re-analysis attributing it to reporting bias — [McKay 2024](https://raw.github.com/cartermaclab/carterlab-papers/main/2024_mckay-etal_reporting-bias-not-external-focus-a-robust-bayesian-meta-analysis-and-systematic-review-of-the-external-focus-of-attention.pdf)
- **Association / dissociation:** mixed; dissociation more useful at low–moderate intensity, association at higher intensity — [Lind et al. 2009](https://www.academia.edu/6579199/); field lacks consensus — [Brick 2014](https://informahealthcare.com/doi/full/10.1080/1750984X.2014.885554)
- **OPTIMAL theory:** three pillars: enhanced expectancies, autonomy, external focus — [Wulf & Lewthwaite](https://gwulf.faculty.unlv.edu/wp-content/uploads/2021/11/Wulf_Lewthwaite_OPTIMAL_Current_Directions_2021.pdf)
- **Autonomy-supportive style [E]:** in an 8-week programme (n=35 women) it raised intrinsic motivation and vitality, controlling style lowered them — [Moustaka 2012](https://ir.lib.uth.gr/xmlui/handle/11615/31163?show=full); trained instructors gave greater gains in vitality and intention to continue — [Ntoumanis 2017](https://selfdeterminationtheory.org/wp-content/uploads/2019/08/2017_NtoumanisThogersenQuestedHancox_SJMSS.pdf). In written health messages results are null or negative — [2×2 experiment, n=218](https://link.springer.com/article/10.1007/s12144-020-00921-y)
- **Affect [E]:** pleasure is stable or rises below the ventilatory threshold, varies near it, and falls in almost everyone above it — [Ekkekakis, Dual-Mode Theory](https://faculty.sites.iastate.edu/ekkekaki/dual-mode-theory-dmt), [2011 review](https://pubmed.ncbi.nlm.nih.gov/21780850/), [2008 study](https://pubmed.ncbi.nlm.nih.gov/18369689/)
- **Imposed pace [E, pilot n=25]:** a speed only 10% above self-selected reduced pleasure in overweight sedentary women, not in normal-weight women — [Ekkekakis & Lind 2006](https://www.nature.com/articles/0803052)
- **Verbal encouragement [E]:** in *maximal* tests, encouragement about every 20–60 s raises results — [Andreacci 2000](https://coachsci.sdsu.edu/csa/vol94/andreacc.htm), [Frontiers 2024](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1360717/pdf). Does not transfer to easy or meditative walking.
- **Music [E]:** meta-analysis of 139 studies: performance g=0.31, affective valence g=0.48; fast tempo better for performance — [Terry 2020](https://research.usq.edu.au/item/q57x6/effects-of-music-in-exercise-and-sport-a-meta-analytic-review)

### Inferences
- **Conflict to design around:** breath and step focus is the core of walking meditation, yet slightly worsens economy at running speeds. So breath/step anchors are fine in W0–W2, where economy is irrelevant. In W4 and running use outside anchors ("to the next tree", "push the ground behind you", "follow the beat"), or whole-body feeling, which cost nothing in the 2014 study.
- Default target = the walker's own speed. Raise by ~5%, not 10%, at a time [D].
- Wording: observation + invitation + reason, no judgement. Examples: "הקצב ירד קצת. אם נוח, אפשר להאריך טיפה את הדחיפה לאחור." / "זה מקטע התאוששות. אפשר לשחרר את הקצב." Never "you are too slow".
- Fade: full cueing in the first two sessions of a type; then widen gaps by 50% from session 3; from session 6 only exceptions [D].

### Gaps
- No user study was found on preferred frequency or annoyance of spoken pace cues. Test it with users.
- Music g for RPE (0.22) and synchronous-music effects were not confirmed.

## 4. What the major apps do

### Takeaway
All expose pace as a range or single target; none of the reachable documents publishes a tolerance width or minimum gap. Exact numbers for "industry standard" tolerance should not be claimed.

### Cited Findings
- **Apple Watch:** pace alert on a target time per mile, compared with *Average* (all miles) or *Rolling* (the last mile) — [Apple Support](https://support.apple.com/guide/watch/start-a-workout-on-apple-watch-apd673ee7114/5.0) (older watchOS). Custom workouts support range alerts, e.g. 133–141 bpm (8 bpm wide) — [Apple Support](https://support.apple.com/guide/watch/create-a-custom-workout-apd66fcd5c5c/11/watchos). watchOS 26 Workout Buddy: voice choice plus alerts for HR zones, time and distance splits — [MacStories](https://www.macstories.net/stories/watchos-26-the-macstories-review/3/)
- **Garmin:** *range alert* whenever above or below user-set minimum and maximum; manual example 10–15 min/mile — [Garmin manual](https://www8.garmin.com/manuals/webhelp/vivoactive4_4S/EN-US/GUID-46450946-24A7-45C1-8CCE-569E379D9600.html). Newer watches alert on *current* pace, older ones on lap average (reply attributed to Garmin in a forum); users complain of noisy alerts, and of instant pace lagging 20–30 s — [forum 1](https://forums.garmin.com/sports-fitness/running-multisport/f/forerunner-955-series/308590/workout-pace-alerts-not-working-correctly), [forum 2](https://forums.garmin.com/outdoor-recreation/outdoor-recreation/f/epix-2/282955/current-pace-instead-of-step-pace-during-workout/1466118) (anecdotal; thread attribution approximate)
- **Runna:** pace alerts say speed up / slow down when outside the target range; in race workouts they steer to the midpoint of the range — [Runna Support](https://support.runna.com/en/articles/8159780-setting-up-and-managing-your-audio-cues); for intervals/tempo in one feature, cues come at lap boundaries, not continuously — [Runna Labs](https://support.runna.com/en/articles/18491520-runna-labs-setting-up-and-managing-your-audio-cues)
- **Strava:** announcements each half or full km/mile, runs only — [Strava Support](https://support.strava.com/en-us/articles/15402180-audio-announcements). No target-pace correction seen.
- **Nike Run Club:** user chooses metrics (time, distance, pace) and frequency; auto-pause, cheers and countdown are options — [Nike Help](https://www.nike.com/help/a/nrc-settings)
- **Runkeeper:** frequency by time or distance, e.g. every 5 min or every mile — [Runkeeper audio cues](https://runkeeper.com/cms/app/audio-cues-in-the-runkeeper-app/)
- **KeepPace:** user-set alert interval 2–120 s — [App Store](https://apps.apple.com/ae/app/keeppace/id6752777137)

### Inferences
- Patterns worth copying: user-set frequency; cues at segment boundaries; separate toggles for corrections and splits. Opportunity: an app that is deliberately quieter.

### Gaps
- Tolerance width, hold time and repeat interval for Apple, Garmin, Nike and Runna not found.

## 5. GPS reality and the decision rules

### Takeaway
At walking speed 5 m of position error matters a lot: do not judge pace on less than 30 s, and prefer 45–60 s when only positions are available. Recommended core rule: ±8% band (±5% to clear), 20 s persistence, 60–120 s between corrections in training modes and 3–4 min in mindful modes, never the same correction more than twice per segment.

### Cited Findings
- Sport watches: distance underestimated by up to 9%, worse in urban and forest areas; running error higher than walking — [JMIR 2020](https://mhealth.jmir.org/2020/6/e17118). Example errors 0.8% open sky, 1.2% urban, 6.2% forest; app studies 2–10% mean error — [same / related review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7381051)
- Off-the-shelf phones: ~10 m position error possible, more in urban canyons — [TU Munich](https://mediatum.ub.tum.de/doc/1187196/document.pdf). Phone GPS error is correlated in time — [Rutgers](https://www.winlab.rutgers.edu/~gruteser/papers/VTC_camera_ready.pdf)
- Doppler speed is less accurate at slow speeds; combining with step data is proposed — [patent](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12076618) (industry claim)
- Phone step counting: accurate even in slow walking — [2018 study](https://pubmed.ncbi.nlm.nih.gov/29460319/); contradicted by over-counting in pocket and under-counting at slow speed — [Strathclyde](https://strathprints.strath.ac.uk/id/eprint/43459)

### Inferences
**Modelled 1-sigma pace error [D, calculation, not measured]:** along-track position error σ, correlation time 60 s, speed from the two end points of window T.

| σ | True speed | 10 s | 15 s | 30 s | 45 s | 60 s | 120 s |
|---|---|---|---|---|---|---|---|
| 3 m (open) | 5 km/h | 12% | 10% | 6% | 5% | 4% | 2% |
| 5 m (typical) | 3 km/h | 33% | 27% | 18% | 14% | 11% | 7% |
| 5 m | 5 km/h | 20% | 16% | 11% | 8% | 7% | 4% |
| 5 m | 6 km/h | 17% | 13% | 9% | 7% | 6% | 3% |
| 5 m | 10 km/h | 10% | 8% | 5% | 4% | 3% | 2% |
| 10 m (urban) | 5 km/h | 40% | 32% | 21% | 16% | 13% | 8% |

Device-reported (Doppler) speed is usually better than this and allows about 20–30 s smoothing; validate on real phones. Consequence: at 3 km/h pace coaching by GPS is meaningless. In meditative walks use only large deviations (>20%) or cadence, or nothing.

**Current MOVA behaviour (read from code, for comparison):** ±5% tolerance; correction after 15 s of deviation, 30 s into the segment; gaps 60 s (speed up), 75 s (ease), 90 s (hold back); meditation: 25 s, and gaps ×2.5; praise once after 90 s on target; device speed lightly smoothed, else 45 s window. Files: `js/engine/walking.js`, `js/views/run.js`, `js/devices/gps.js`. By the model above ±5% with 15 s is inside the noise band, so false corrections are plausible when the pace comes from positions; device-reported speed should do better (field-test).

**Core state machine [D]**
1. *Input:* v = median-filtered speed over W seconds; reject fixes with accuracy >30 m for coaching (still usable for distance).
2. *Target:* `band = [vT × (1 − tol), vT × (1 + tol)]`; enter "off" outside tol, return to "on" only inside tol_clear (hysteresis).
3. *Gate:* say nothing if in the first N s of a segment, last 20 s, within 5 s of other speech, during a reflective question or silence, GPS stale >10 s, stopped, grade >3%, or 30 s after resuming.
4. *Persist:* deviation must hold H seconds.
5. *Cue, then wait:* min gap G; repeat the same direction at most twice per segment. After two unanswered cues, **change the target, not the person**: set vT to the current average and say so once.
6. *Escalation down:* cue 1 sentence; cue 2 a 2–3 word reminder or tone/haptic; then silence.

| Mode | W (s) | tol | clear | N (s) | H (s) | G (s) | Max corrections | Speaks when |
|---|---|---|---|---|---|---|---|---|
| Formal meditation (W0) | – | none | – | – | – | – | 0 | never on pace |
| Mindful / spiritual / coaching walk (W1–W2) | 60 | only >+20% fast | +12% | 120 | 40 | 240 | 1 per 10 min | clearly rushing: "possible to soften the step" |
| Easy walk | 45 | ±12% | ±8% | 60 | 30 | 180 | 1 per 8 min | mostly too fast |
| Brisk walk | 30 | −8% / +12% | ±5% | 45 | 20 | 90–120 | 2 per segment | slow → invite up; very fast → "save some" |
| IWT fast (3 min) | 20–30 | −8% / none above | −5% | 30 | 15 | 60 | 2 per interval | slow only |
| IWT slow (3 min) | 30 | +10% / none below | +5% | 45 | 20 | 90 | 1 per interval | too fast only |
| Easy run | 30 | +5% fast / −12% slow | ±3% | 90 | 20 | 120 | 1 per km | mainly too fast |
| Tempo run | 20–30 | ±4% | ±2.5% | 45 | 15 | 60–75 | 1 per 2 min | both directions |
| Run intervals (≤3 min) | rep average | ±5% | – | – | – | end of rep | 1 per rep | after the rep only |

**Choosing the sentence (priority order) [D]**

| Condition | Say |
|---|---|
| Safety flag (user reports pain, dizziness, chest symptoms) | stop, see section 7 |
| HR above ceiling (e.g. >85% HRmax for a walk, or > target zone +5 bpm) for 45 s | slow down, even if pace is "slow" |
| Pace slow **and** HR in or above zone | praise effort, do not ask for speed; lower target |
| Pace slow, HR below zone, cadence low | "slightly quicker, shorter steps" (cadence cue, +5 spm at most) |
| Pace slow, no HR | invite to speed up; ask talk test at next boundary |
| Pace fast, HR/talk test fine, brisk session | say nothing or raise target ~3–5% next time |
| Pace fast in recovery or easy | invite to ease |
| On target 90 s | one affirmation per long segment, then silence |
| Uphill >3% | "Hill: keep the effort, let the pace drop" once; mute slow cues |
| Stopped | see section 6 |
| No GPS 75 s | say once that you guide by time and feeling |

- HR cues react slowly: judge on a 30–60 s mean, not in the first 2 min of a segment [D, common practice].
- **Personal baseline:** in walk 1, measure 3 min "usual" and 2 min "fast but you can speak". Brisk target = usual + ~⅔ of the difference; IWT fast = the "fast" value; slow = usual or ~10% below. Re-test every 4 weeks. This avoids population targets by age and sex.
- **Talk budget:** coaching speech on pace ≤ ~3% of session time in meditative modes, ≤ ~10% in training modes.
- **No-sensor fallback:** cadence by music tempo or metronome (e.g. 100 / 115 / 125–130 bpm), talk test at boundaries.
- Announce splits per km in runs; in mindful modes no numbers at all until the summary.

### Gaps
- No published measured phone pace error at walking speed was found; field-test (known 1 km, three phones, open and urban).

## 6. Hills, stops, heat adjustment

### Takeaway
On hills coach effort, not speed. Use grade-adjusted targets only above ~3% and only if elevation data are good; browsers' altitude is weak, so in a web app simply mute "speed up" on climbs.

### Cited Findings
- Energy cost rises steeply uphill, is lowest at about −10% (walking 0.81 J/kg/m at −10% vs 17.33 at +45%), and rises again on steep descents (running minimum 1.73 at −20%, 18.93 at +45%) — [Minetti 2002](https://air.unimi.it/handle/2434/14705); mirrored abstracts report the walking and running figures separately. Running polynomial C(i) = 155.4i⁵ − 30.4i⁴ − 43.3i³ + 46.3i² + 19.5i + 3.6 — [paper quoting Minetti](https://pmc.ncbi.nlm.nih.gov/articles/PMC3024815) (one of the returned papers; exact page not opened)
- Tobler: km/h = 6·exp(−3.5·|S + 0.05|) — [Wikipedia](https://en.wikipedia.org/wiki/Tobler%27s_hiking_function)
- Strava's GAP is built on heart rate from ~240,000 athletes: maximum downhill help factor 0.88 at −9%, back to 1.0 at −18% (energy model said 0.5 at −18%) — [Strava Engineering](https://medium.com/strava-engineering/an-improved-gap-model-8b07ae8886c3)
- Heat: marathon times slow by 0.3–0.4% per °C WBGT outside 7.5–15 °C — [PMC8677617](https://pmc.ncbi.nlm.nih.gov/articles/PMC8677617). Top men slowed 1.7 / 2.5 / 3.3 / 4.5% across WBGT bands up to 25 °C, slower runners more — [Ely 2007](https://experts.umn.edu/en/publications/impact-of-weather-on-marathon-running-performance/), [Outside](https://www.outsideonline.com/health/running/training-advice/science/how-much-should-you-slow-when-running-in-the-heat/?scope=anon)
- Garmin auto-pause: when stopped, or below a user-set pace/speed — [Garmin manual](https://www8.garmin.com/manuals/webhelp/legacy/EN-US/GUID-6D3747A8-EB3E-4C32-9C06-C8AC081D0C84.html)

### Inferences
**Speed as a share of flat speed at equal effort [calculated from the two formulas]**

| Grade | Walk, Tobler | Run, Minetti (1 / cost ratio) |
|---|---|---|
| +3% | 0.90 | 0.85 |
| +5% | 0.84 | 0.77 |
| +8% | 0.76 | 0.66 |
| +10% | 0.70 | 0.60 |
| −5% | 1.19 (likely exaggerated) | cap at ~1.10 by Strava's heart-rate model |

- Example: 6.0 km/h brisk target becomes ~5.0 km/h at +5%.
- Downhill: never cue "faster"; "short, soft steps".
- **Stops [D]:** speed <1.8 km/h for 8–10 s = stopped. Pause pace judgement and time-in-target, keep the session clock optional. Say nothing for the first 20–30 s. In mindful modes use it: "a stop is part of the walk: feel your feet". Never encourage crossing. After 2 min ask once "shall we continue?". On resuming wait 30 s before judging pace. Never cue "speed up" within ~30 s of a stop (a crossing may be near).
- Wind: no rule; treat as a hill (effort first).
- Heat target: subtract ~3–5% from pace targets at high heat load and disable "speed up" cues; at heavy load offer indoor, shorter, or another time.

### Gaps
- Wind effect not researched. Minetti walking polynomial and Strava auto-pause logic not confirmed.

## 7. Web app limits and native alternatives

### Takeaway
A web app can coach pace only while the page is visible. Reliable locked-screen guidance requires a native app or wrapper.

### Cited Findings
- iOS: WebKit does not support keeping sites running in the background with the screen off — [WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=193946) (one of the bug results; comment text via search extract)
- Android Chrome: geolocation watches are suspended when backgrounded or locked, by bug-tracker reports — [Mozilla 1653549](https://bugzilla.mozilla.org/show_bug.cgi?id=1653549), [Mozilla 1482733](https://bugzilla.mozilla.org/show_bug.cgi?id=1482733)
- Screen Wake Lock: iOS 16.4+ in Safari; in Home Screen web apps fixed only in 18.4 (31 March 2025) — [Safari 18.4 notes](https://developer.apple.com/documentation/safari-release-notes/safari-18_4-release-notes.md), [WebKit 254545](https://bugs.webkit.org/show_bug.cgi?id=254545)
- Motion sensors on iOS: `DeviceMotionEvent.requestPermission()`, needs a user gesture — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/requestPermission_static); HTTPS only — [WebKit 203287](https://bugs.webkit.org/show_bug.cgi?id=203287)
- Native iOS: Location updates background mode + `CLBackgroundActivitySession` — [Apple](https://developer.apple.com/documentation/corelocation/handling-location-updates-in-the-background.md); `HKWorkoutSession` on iPhone from iOS 26 — [WWDC25 session 322](https://developer.apple.com/videos/play/wwdc2025/322). Developers report background gaps on iOS 26/27 — [forum](https://developer.apple.com/forums/thread/844579) (unconfirmed). Background device-motion callbacks need an active location session — [forum](https://developer.apple.com/forums/thread/841001)
- Native Android: foreground service of type `health|location`; on Wear OS `ExerciseClient` — [Android Developers](https://developer.android.com/health-and-fitness/health-services/active-data)

### Inferences
- Web version: wake lock + dimmed "pocket" screen; if the page was hidden, fall back to time-based guidance and say so once. Native wrapper (e.g. Capacitor with background location) should be the first technical decision for a dedicated walking app, because it also unlocks HealthKit / Health Connect heart rate and steps.
- Cadence from the accelerometer: dominant frequency 1.2–2.5 Hz over 8–10 s; use only when confident.

### Gaps
- The W3C spec text on hidden documents was not confirmed.

## 8. Safety

### Takeaway
Safety cues override every other cue, and coaching content must never discourage stopping.

### Cited Findings
- Stop and seek medical advice for chest pain or discomfort (also neck, jaw, arms), shortness of breath at rest or mild effort, dizziness or fainting — [ACE summary of ACSM](https://www.acefitness.org/continuing-education/certified/february-2018/6898/new-preparticipation-guidelines-remove-barriers-to-exercise); also palpitations, unusual fatigue, ankle swelling — [ACSM brochure](https://acsm.org/docs/default-source/files-for-resource-library/cpi-who-needs-a-stress-test-before-exercising-brochure.pdf)
- PAR-Q+ 2024 asks (seen items) about chest pain at rest, in daily life or activity; dizziness or loss of consciousness in 12 months; bone/joint problems; medically supervised activity only — [PAR-Q+](https://vancouver.ca/files/cov/parq-plus.pdf)
- Exertional heat illness signs: dizziness, headache, nausea, unsteady walk, weakness, cramps, chills; exertional heat stroke is an emergency — [ACSM 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10041407)
- Israel: Ministry of Health advises cutting strenuous activity in hot weather, resting in shade, and 2–4 additional glasses of cold water when active — [Israel Hayom quoting the Ministry](https://www.israelhayom.co.il/health/article/21091348), [Kipa](https://www.kipa.co.il/חדשות/1203854-0/?amp=1); in heat stroke do not give the person a drink — [bhol](https://www.bhol.co.il//news/1572117) (press reports; article attribution among these three approximate)
- Night: with reflective "biomotion" markings drivers recognised pedestrians at 319 m vs 185 m — [2017 study](https://pubmed.ncbi.nlm.nih.gov/28211184/); a reflective vest alone was no better than nothing in one open-road study, ankles + wrists were good — [Perception](https://journals.sagepub.com/doi/abs/10.1068/p6017)
- Dogs: stay still, calm, no direct eye contact, do not run — [CDC](https://cdc.gov/healthy-pets/about/dogs.html)

### Inferences
- **Stop script [D]:** "Stop now and sit down. If you have chest pressure, trouble breathing or feel faint, call Magen David Adom, 101." Then silence, music off, no return to coaching.
- **Pre-walk card:** water, hat, hour of day, phone charge, one ear free or transparency mode, reflective bands on ankles and wrists after dark. Eyes open always; no closed-eye instruction except when standing still in a safe place.
- Heat: hide IWT, tempo and intervals when the forecast heat load is heavy; suggest early morning or evening.

### Gaps
- No official Israeli hour window (e.g. "before 10 / after 17"), no WBGT cut-off (28 °C is often quoted) and no "cool first, transport second" wording confirmed. Check gov.il and the ACSM statement before publishing such numbers.
- Full PAR-Q+ wording and headphone safety evidence not retrieved.
