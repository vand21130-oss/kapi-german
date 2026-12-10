# A1 adult pilot: first day in German class

Five small activities: Lesen, Sprechen, Schreiben, Vokabeln, Geschichten. Hören intentionally has no activity or generated audio. This is a pilot, not a complete A1 curriculum.

Navigation enters through the existing level selector. Progress and drafts live only in `kapi.a1.progress.v1`; no B2/old vocabulary/fish migration. Activity content is in `a1-data.js`. Adding speaking/writing tasks requires matching server-owned task definitions in `lib/a1-assessment.cjs`.

Speaking audio is explicitly uploaded (max 3 MB) to existing `/api/transcribe`, then the learner checks the editable transcript. Manual transcript works without transcription. Transcription still requires the existing Gemini key. The assessment evaluates text, not pronunciation.

Both speaking and writing POST to existing `/api/check` with mode `a1_evaluate`, level `A1`, taskId, skill, answer. Existing Gemini/OpenRouter keys, fallback and access gate are reused. No client keys or new environment settings. Server validates task/skill/input and provider JSON; A1 rubric accepts understandable elementary communication, corrects real errors and does not apply B2 standards. Text is safely rendered. Failed requests retain drafts and do not mark completion; navigation cancels pending work.

Validation: `npm test`; server provider calls are mocked. Real provider quality and authenticated production transcription need a preview smoke test with the project's existing environment variables. Do not claim pronunciation scoring or complete A1 coverage.

## Lektion 1 reading chat

`a1-chat.js` replaces the introductory reading quiz with an authored 10-turn conversation. Tea and coffee are both valid story branches; wrong choices show a Vietnamese explanation and keep the learner at the same turn. The transcript translation is available only after the ending. Progress and mistakes use `kapi.a1.chat.first-day.v1`; the existing activity ID and completion storage remain compatible. Restart resets the conversation but retains previously earned activity completion.

There are no API calls in this reading activity. This does not add service-worker caching or promise that the website can be freshly opened without internet. Speaking and writing continue using the existing endpoints; Hören stays empty.

### Lesson 1 reading sequence
New learners see six short introduction cards before chat: names, origin/residence, languages, drinks/meeting places, time/farewells, and classroom messages. Cards explain the relevant German in Vietnamese without translating the live exercise. Navigation saves `introStep` and `introDone` inside the existing chat key. Existing chat progress resumes without an introduction gate; the learner can reopen all cards with “Xem lại câu mẫu” and return to the same question or recap. Replay retains completed preparation. Reading now estimates 12 minutes, including preparation and recap; no forced timer. Other skills and levels are unchanged.

### Lektion 2: Ein Kaffee zusammen?
- Five new activities: `cafe-read`, `cafe-speak`, `cafe-write`, `cafe-words`, `cafe-story`. Skill lists group activities by Lektion; the B2-style A1 home stays unchanged. Hören remains empty.
- `a1-cafe.js` supplies authored content to the shared reading renderer: six preparation cards, a German café menu, ten conversation turns (tea/coffee branches), explanations for wrong replies, and a recap with two optional retrieval questions.
- Separate chat key `kapi.a1.chat.cafe.v1`; existing Lesson 1 data remains at `kapi.a1.chat.first-day.v1`. Reading, vocabulary and story quizzes never call an API. Café speaking/writing reuse the A1 allowlist and shared assessment/transcription endpoints only on explicit submission.
- Fixed the stage bar: Introduction is a real button, accessible during and after practice. Practice unlocks after preparation. Recap unlocks after finishing the conversation. After completion, Practice shows the chat history and Recap shows the summary; switching stages never resets answers.
- Verification: 138 automated tests passed, including both drink branches, separate storage, navigation, local quiz grading, and scoped speaking/writing assessment. Browser QA on an isolated local reading-component page checked preparation, the tea path, menu display, and transitions among all three stages. Full-site authenticated/API browser testing was not performed.

### Lektion 3: Wer ist das?
- `a1-family.js` registers one shared topic and five activities: `family-read`, `family-speak`, `family-write`, `family-words`, `family-story`. Load after a1-data/a1-chat/a1-cafe and before a1.js. Totals: three lessons, three activities per active skill, zero Hören activities. The course is still under construction.
- Six introduction cards use visible essentials plus optional explanations. Targets: family relationships, mein/meine and dein/deine in introduction patterns, er/sie, ages 20/22/24/27, jobs, and short third-person introductions. The ten-turn chat offers Mira (24, teacher, Berlin) and Ben (27, cook, Hamburg) branches; mistakes, progress and optional recap are isolated at `kapi.a1.chat.family.v1`.
- Speaking/writing accept fictional relatives or friends; no real family photo is requested. The two task IDs are allowlisted on the existing A1 assessment route. Local reading/vocabulary/story exercises make no model calls; Hören stays empty.
- Original six-panel comic `assets/a1-stories/family.png`: Kapi shows Mira's photo, Lumi guesses she is a student, Kapi identifies her as a teacher, and Mira arrives. German text and Vietnamese translation are also available in HTML. Made with the built-in image generator using the existing pencil Kapi as identity reference. Prompt brief: six numbered colored-pencil panels on cream paper; Kapi with orange on head, teal-scarfed otter Lumi, adult sister Mira with yellow scarf/glasses; exact A1 dialogue matching story text. This asset is loaded only when its story is opened.

### Lektion 4: Auf dem Markt
- `a1-market.js` adds five activities around shopping for breakfast: food, countable quantities, brauchen/haben, kein/keine in practiced patterns, unit prices and totals, buying politely, bags and payment. Load after a1-family and before a1.js. Four lessons now provide twenty activities; Hören remains empty.
- Reading follows six introduction cards → ten-turn branching chat → recap. Apples/pears branches and either payment method are valid. Every wrong reply explains the mismatch without advancing. A German price list distinguishes per-item prices from totals. Shared menu rendering now accepts escaped caption/column labels, keeping the café defaults unchanged.
- Separate storage: `kapi.a1.chat.market.v1`. Reading, vocabulary and story quizzes are local. Two server-allowlisted tasks reuse the shared A1 assessment route on explicit submission; no new API settings. Random suggestions include the five new activities.
- Original six-panel comic: `assets/a1-stories/market.png`. Built-in image generation used the family comic as colored-pencil style and character reference. Prompt: Kapi and teal-scarfed Lumi at a market; two apples on the list, Lumi mistakes a pear for an apple, Kapi corrects him, asks the price, seller says two euro, final basket holds two apples. Exact German text matches the HTML transcript. A correction replaced malformed floating seller arms in panel 05 with anatomically connected arms and two apples on the counter. The corrected image was visually inspected before copying to the project.
- Validation covers every ten-turn path, both fruit branches and both payment choices, intro navigation, resumed storage, earlier lesson preservation, local wrong/correct grading, full-size comic link, scoped API requests and random selection across all twenty activities. Provider responses are mocked; no live provider or full-site browser QA in this change.

### Assessment policy across levels
`lib/assessment-policy.cjs` defines separate A1/A2/B1/B2 teaching profiles and shared warm, evidence-based feedback. The server selects the profile, not an arbitrary client-supplied level. A1 uses its validated task and Lektion scope; existing B2 writing/speaking retain their rubrics, HTML and challenge separator. A2/B1 profiles are prepared for future activities, not active assessment endpoints: new courses must register their own tasks, taught scope and validation before calling a provider. Never route missing A2/B1 tasks through the B2 default.

Feedback acknowledges submission before analysis. It must not assert improvement without comparison evidence. Corrections preserve the learner's meaning and facts; A1 `corrected` only repairs submitted sentences while `nextStep` separately suggests a missing idea with a short taught pattern. Minor errors still receive explanations. Warm tone does not relax task criteria. Provider generation remains probabilistic; prompt and integration tests do not guarantee every live response will follow the wording perfectly.

### Lektion 5: Feierabend!
- Five activities in `a1-free-time.js` cover free-time preferences, availability, Friday/Saturday/Sunday, am/um, and simple invitations. Four focused preparation cards avoid introducing a full grammar unit. Hören stays empty.
- Lesen uses a new calendar puzzle, not the shared chat: read Kapi/Lumi notes, choose an activity and time, and resolve three invitations. Wrong combinations explain the conflict; there is no timer. Introduction → practice → recap remains revisitable, with optional deeper explanations and two recap questions.
- Storage `kapi.a1.planner.free-time.v1` validates saved state and handles denied storage. Replay keeps earned completion. Reading, vocabulary and stories run locally; speaking/writing call existing endpoints only on submission with server-owned Lektion 5 scope.
- Original six-panel colored-pencil comic `assets/a1-stories/free-time.png`, generated with the family comic as style/identity reference: Lumi invites Kapi, Friday work conflicts, they agree on Saturday at 16:00 and walk in the park without a laptop. German dialogue and optional Vietnamese transcript match the image.
- Automated validation covers all calendar combinations, progression, persistence, damaged/blocked storage, local quizzes, transcripts, scoped assessment and earlier lessons. Provider calls are mocked. Full-site authenticated browser/API testing was not performed.
- Verification: 158 tests passed. Isolated browser preview checked introduction gating, calendar layout, selection and correct-answer explanation.

### Lektion 6: Wo ist mein Schlüssel?
- `a1-home.js` registers five activities about rooms, household objects and finding lost belongings. Eight core nouns and short Wo ist/sind, Hier ist/sind, mein/meine and location chunks; explanations do not introduce an entire case/preposition table. Hören remains empty.
- New reading mechanic: four introduction cards → a four-clue apartment search → recap. Choose a room and inspect the object named in its German note, then check a jacket pocket. Wrong choices explain the clue. Optional vocabulary support handles incidental words (Zettel, Bon, links/rechts). There is no timer or model request.
- `kapi.a1.search.home.v1` isolates validated progress, mistakes and recap answers; revisiting preparation preserves practice. Replay keeps earned overall completion. Speaking/writing reuse the existing explicit-submit endpoints and new server-owned task/scope definitions. Other levels keep their existing policies.
- User-approved six-panel colored-pencil image `assets/a1-stories/home.png` was generated before implementation using the Lesson 5 comic for style/characters. Kapi and Lumi search kitchen/living room, check Kapi’s green cardigan and find the key in his pocket. Exact German dialogue is also provided as accessible text, with optional Vietnamese after quiz checking. No changes to the approved artwork.
- Validation: automated coverage for every wrong room/object, intro/review/completion, reload, corrupt/blocked storage, scoped API submission, comic and local grading. Isolated browser QA checked introduction gating, room/object layout, wrong feedback and next-clue progression. Full-site authenticated and live-provider tests were not performed.

### Teaching rule: core before vocabulary
For future lessons, introduce the core language concept with clear examples before expanding the topic vocabulary, then provide a small check with explanatory feedback before the main game. Do not introduce changed grammatical forms without explaining the connection to the basic form. Keep each step bounded for adult beginners.

Lesson 6 now has seven introduction cards: noun/article basics, grammatical gender, mein/meine, plural die and ist/sind, grouped vocabulary, location Dativ/im, and suchen with Akkusativ/meinen. Each card includes a local optional check with feedback for either answer. Article colours supplement visible labels. The introduction estimate is reflected in an 18-minute reading estimate, not an enforced timer. Existing v1 storage remains in place; introVersion 2 maps old card positions without resetting prepared/solved game progress. The four-clue game and approved comic remain unchanged.

### Six-lesson grammar revision

`a1-grammar.js` is the shared introduction-content layer. It replaces each card's
core explanation and adds a Kapi/Lumi scene and an authored local check, while
retaining the existing example pairs, optional detail and lesson-specific game.
Load it before the reading modules. Card positions/counts remain stable: 6, 6, 6,
6, 4, 7 (35 cards). Essential reasons must remain visible, not only in a disclosure.

- Lesson 1: subject/verb forms, exceptions, statement vs W-/yes-no questions,
  origin/location, gern, time and negated instructions.
- Lesson 2: gender vs sentence role, ein/eine/einen, price subject vs order object,
  verb-second after Dann/Heute, short replies, modal + infinitive.
- Lesson 3: sein, singular/plural introductions, owner vs noun endings,
  er/sie, age and professions, linked short sentences.
- Lesson 4: brauchen/haben, noun plural and quantities, kein/keine/keinen vs nicht,
  kostet/kosten, polite requests, fronted information.
- Lesson 5: gern/nicht gern, lesen exception and spazieren gehen, free time,
  am/um and verb-second, suggestions and meeting arrangements.
- Lesson 6: how to find/learn a noun's gender, limited -chen clue, three labelled
  bins with show/hide/retry, possessives and plurals, then separate location
  Dativ and object Akkusativ explanations before the apartment search.

The sorting activity requires seeing each label before recall. All controls are
buttons (keyboard/touch), with written article labels as well as colours. Optional
checks never unlock/complete the reading game or call an API. Shared answers use
`kapi.a1.grammar.v1`; the apartment's revised questions use `introVersion: 3`.
Version-2 introduction positions and solved game progress survive, while old quiz
choices reset because the revised choices have different meanings. The original
version-1 four-card mapping remains in place. Hören and all existing comics remain
unchanged.

Validation: 47 A1 tests passed including wrong/correct retries across all six
introductions, persisted checks, blocked storage, three-bin recall and legacy
progress. Browser QA of the isolated component preview verified first-lesson
feedback, returning to the prepared home introduction and wrong/right bin choices.
No mobile viewport or live provider test was performed for this change.

## Guided grammar steps across lessons 1–6

Each introduction card now starts with one example and its meaning, then a small
explanation, a local word-building exercise and an optional personal draft. Extra
points have separate turns; the full explanation and existing quiz remain in a
closed reference disclosure. Learners can revisit any step without a completion
gate. Matching a supplied sentence is described as matching the model, not as
mastery. Personal writing is explicitly ungraded and is not sent to an API.

`kapi.a1.guided.v1` stores the current step and separate drafts for each small
point. Existing lesson/game progress is untouched. The home article shelf remains
available, and Hören remains empty.

Validation: all 47 existing A1 tests passed. Three new guided-flow tests passed
on a targeted rerun after correcting the test harness Event constructor and
using a plain-text draft fixture (the DOM shim preserves encoded textarea text).
The tests cover six entry points, construction feedback, optional draft retention,
separate drafts between points and blocked storage. No browser visual check or
real provider call was performed for this revision. These checks validate UI
behavior, not learner comprehension.

## Visible, complete teaching before practice (revision after PR 59)

PR 59 hid the full explanation behind a disclosure. This made prerequisite
concepts such as ich/du easy to miss. All 35 introduction cards now show their
existing examples, grammar explanations and former “more” paragraphs in the
main flow, before the guided exercises. One shared renderer serves all six
lessons; card indices, stored progress and personal drafts remain unchanged.

Expanded foundations include speaker/listener roles and conjugation in lesson 1,
case and polite ordering in lesson 2, sein/possessives/pronouns in lesson 3,
quantities/negation/requests in lesson 4, preferences and scheduling in lesson 5,
and noun gender versus case in lesson 6. Comparison tables and explanations of
phrases used in the reading games accompany the existing examples. Basic noun
labels retain their colors; a declined article inside a location phrase is no
longer colored as though its spelling changed the noun's gender.

Teaching rule: explain meaning, use and the reason for a form, with contrasted
examples, before asking learners to use it. Small steps organize complete
explanations; they must not hide essential prerequisites. Reading support for
new phrases should identify the relevant pattern, not merely tell students to
memorize an unexplained string. Keep core learning local and free writing
explicitly ungraded. Hören remains empty.

Validation: all 51 A1 tests passed before the final wording/color correction;
a targeted regression rerun verifies the final article rendering. The tests
cover visible teaching across all 35 cards, ordering before practice, draft
retention and existing games/progress. Desktop browser QA on an isolated preview
verified lesson 1 explanations and sentence feedback, and lesson 6's accessible
introduction and location table. No mobile viewport or real provider test was
performed. These checks do not establish learning outcomes.
