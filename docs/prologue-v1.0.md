# PROLOGUE — 始まりの曲 / EVENT 0001
Q001–Q030 and EVENT 0001 Q001–Q050 approved. v0.45.10.9 integration.
## Prologue
- 20 scenes, 80 displayed narrative lines per play, 20/35/15/10 by chapter.
- Nine choices of three alternatives with individual reactions; no gameplay stat/relationship changes.
- Black dream, no time/location; 06:30 wake/title, fixed scene times, 08:00 classroom; no duplicated seating narration.
- Existing conversation UI, background and sister portrait references; parents have no portrait.
- First-run mandatory, skip after completion, history, playback controls, save/resume, read-only replay. Existing saves without the prologue field are not restarted.
## EVENT 0001
- Forced handoff for newly started runs after prologue completion/skip, including save/reload.
- 24 approved opening choices and scores, 60 individually authored topics (two exchanges per topic), five score ranks and shared rank-specific conversation sections. 24 or 32 exchanges per route; 8-exchange blocks with natural choices, optional extension.
- All 15 approved ending names/rewards; distinct three-exchange closing sequences. Contact consent/decline; no forced player love. Actual stat change respects existing 0–100 bounds. 17 impression categories, name reveal, archive and encounter transcript.
- One-time relationship change, first-contact phone thread, encounter memory, subsequent greeting/hobby/memory/apology hooks. Free-seat context belongs to the event; normal seat map remains unchanged.
## Verification
- Exhaustive current route test: 23,760 terminal paths (accepted/declined contact tested), all 60 topics, five ranks, 15 endings, 24/32 exchanges, save reconstruction.
- Mock DOM integration test and existing core self-tests, existing 693 timetable checks.
- Real Chromium test in GitHub Actions: 390x844, prologue 80 lines, two IndexedDB save/reload checkpoints, forced encounter, accepted contact, reward applied once and return to main game. See workflow for the exact revision and status.
## Scope limits / next work
- This is an integrated playable first release, not certification of all 50 event questions. Not every initial-action/topic combination has an entirely independent 20–100-exchange script; shared score-specific sections are used. The 40 emotion/relationship categories, 40 downstream integration items, and 60 individual acting cues are not fully implemented. Future events are not yet authored. Fixed game time 08:00 throughout the encounter is used to preserve the existing schedule. Negative rewards are clipped at zero by existing relationship bounds.
- The prologue's route IDs and existing background references are reused, not new bespoke visual assets. No full asset-by-asset or iPhone hardware test. Full regression of all game systems not claimed. Audio and high-resolution title image remain deferred.
- Source data: data/prologue.json and data/event-0001.json, embedded inline in index.html for standalone loading.
- Repeatable tests: tests/event-0001-coverage.cjs, tests/prologue-event-0001-integration.cjs, tests/prologue-event-0001-browser.cjs; workflow .github/workflows/prologue-event-0001.yml.
