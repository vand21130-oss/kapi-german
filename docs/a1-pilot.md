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
