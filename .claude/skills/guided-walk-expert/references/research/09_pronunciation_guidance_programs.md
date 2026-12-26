# 09 Pronunciation, wording and amount of guidance, programmes, short notes, walking with/without music (26 Dec 2026)

Labels: [READ] page or paper read directly; [EXTRACT] seen only through a search extract; [LOCAL] our own measurement; [D] design decision.

## Pronunciation
- [READ] Hebrew without niqqud is ambiguous, and niqqud does not mark stress or fully resolve shva; ASR round-trips do not detect such errors. Best open system in the paper still had 23% of sentences with at least one stress error on a 250-sentence stress test - [Phonikud, arXiv 2506.12311](https://arxiv.org/abs/2506.12311)
- [READ] ElevenLabs: phoneme dictionaries work on v4, v4 turbo, flash v2 and v3; non-English IPA needs v4 / v4 turbo; v4 reads inline IPA between slashes; alias entries work elsewhere; v3 and v4 do not take SSML breaks; results vary, test with your voice - [Best practices](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices), [Eleven v4](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4)
- [LOCAL] 28 Hebrew carrier sentences (one risky word each); 336+112 clips; voices shira, ori, or, maya, tamar for v3, shira and ori for v4; one seed; judge = Allosaurus universal phone recogniser (Hebrew inventory), phone-weighted distance to the right vs the wrong reading, margin 0.25. Right/wrong/unclear: v3 plain 81/21/38, v3 niqqud 100/13/27 (n=140 each); v4 plain 29/14/13, niqqud 34/6/16, IPA 43/4/9 (n=56 each); same two voices in v3: plain 36/8/12, niqqud 44/3/9. Three items are not informative because the recogniser misses them: עקב (all unclear), מלאה (heard as "milia" even with IPA), הודיה.
- [LOCAL] 22 English sentences, v3 plain vs v4 with inline IPA, two voices: "live for" with /lˈɪv/ came out as "laɪv" in both voices.
- Limits: noisy recogniser, one take, no human listening yet, no confidence intervals claimed.
- Gender agreement of numerals: standard Hebrew grammar; the Academy's own page could not be opened from here.

## How to guide: amount and wording
- [EXTRACT] 35 novices, 20-min sessions with 10 min guided and 10 min unguided: focused attention higher when guided, heart rate also higher, read by the authors as effort to follow instructions - [Han 2025, Front Psychol](https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1572499/full)
- No study found that varies the share of talk vs silence. All percentages in the skill are [D].
- [EXTRACT] Autonomy-supportive vs controlling wording: better learning, choice, self-efficacy and affect in [Hooyman 2014](https://doi.org/10.1016/j.humov.2014.04.005); larger replication-style study (N=156): higher perceived autonomy and competence, no performance difference - [St. Germain 2025](https://raw.github.com/cartermaclab/carterlab-papers/main/2025_st-germain-etal_autonomy-supportive-instructional-language-does-not-enhance-skill-acquisition-compared-to-controlling-instructional-language.pdf)
- [EXTRACT] "Guiding practices" is one of six domains in the teaching-competence tool for mindfulness teachers - [MBI:TAC](https://mbitac.bangor.ac.uk/documents/MBITACmanual0517.pdf) (wording criteria not read)

## One walk or a programme
- [EXTRACT] Best Possible Self, 29 studies: wellbeing d=.325, optimism .334, positive affect .511 - [Carrillo 2019](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6756746/). Writing, imagery and both were equivalent for immediate effects (n=141) - [2023](https://pubmed.ncbi.nlm.nih.gov/36724699/). Five minutes of daily imagery for two weeks raised optimism beyond mood - [Meevissen 2011](https://pubmed.ncbi.nlm.nih.gov/21450262/)
- [EXTRACT] Induced positive fantasies lowered energy vs questioning, negative or neutral ones - [Kappes & Oettingen 2011](https://www.psy.uni-hamburg.de/arbeitsbereiche/paedagogische-psychologie-und-motivation/personen/oettingen-gabriele/dokumente/kappes-oettingen-2011.pdf)
- [EXTRACT] Mental contrasting with implementation intentions, 24 effects: g=.336, possibly inflated by publication bias; more with a live person (.465) than with a document (.277) - [Wang 2021](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8149892/)
- [EXTRACT] Workplace coaching, k=17: no moderation by number of sessions or duration - [Jones 2016](https://centaur.reading.ac.uk/74522/1/Jones%20et%20al%202016_JOOP.pdf). Longer positive-psychology interventions did better for depression - [Bolier 2013](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3599475/). Mindfulness programmes, 203 RCTs: no robust dose-response for distress - [Strohmaier 2020](https://doi.org/10.1007/s12671-020-01319-4)
- [EXTRACT] Habit timing: medians 59-66 days, means 106-154, individuals 4-335, from four studies - [Singh 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/)
- [D] Six walks, 2 per week, monthly check.

## Short notes and progress checks
- [EXTRACT] 138 studies, N=19,951: prompting progress monitoring improved goal attainment, d=0.40 (0.32-0.48); larger when recorded physically or made public - [Harkin 2016](https://eprints.whiterose.ac.uk/id/eprint/87431/)
- [EXTRACT] Expressive writing in healthy and subclinical samples, 31 RCTs: g=-0.12 on distress - [2022/23 meta-analysis](https://ifp.nyu.edu/2023/meta-analyses-systematic-reviews/bjc-12408/)
- [D] One sentence, at most two open topics, on the phone only. No source tested this exact format.

## Music in walking meditation
- Traditional walking meditation and the MBSR version are practised in silence (see 01).
- No trial found that compares walking meditation with and without music.
- [EXTRACT] Seated pilot 2019: experienced meditators preferred silence, then music without a melody; novices preferred music without a distinct melody.
- [EXTRACT] Loving-kindness with background music: more low-arousal and prosocial positive emotion, difficulties unchanged - [2024](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10968550/)
- [EXTRACT] Self-paced treadmill, n=31: music more enjoyable than control, no difference between music and mindfulness - [WSU 2020](https://showcase.wsu.edu/2020/04/02/the-effects-of-music-versus-mindfulness-on-affective-responses-to-self-paced-treadmill-walking/)
- Product rule set by the owner: music on by default in every guided walk; the free walk is the user's choice; meditation also has a one-tap "no music".
- [LOCAL] ElevenLabs music_v2_5: a plan with 106, 130 and 106 BPM chunks was measured at 108 throughout, and one with 84 then 110 stayed at 83. Separate tracks per tempo measured within about 2.5% of the request in 15 of 16 cases; one 68 BPM track read as 73.8 even after a second take. Beat tracker = librosa, not ears.

## Casting (26 Dec 2026)
- [LOCAL] 20 voice/role combinations in Hebrew, two takes each, eleven_v3, stability 0.5: median pitch, 5-95 percentile pitch range, pause count and variability, breath-like events, transcript match. These are proxies; none of them measures "sounds human". One follow-up sentence with the word for "year": Shani garbled it in 4 of 7 takes by transcript; Maya, Liron, Eilai and Noam 4 of 4 correct.
- Voice categories come from the ElevenLabs shared library ("professional" / "high_quality"); speaker identity and rights were not verified.
