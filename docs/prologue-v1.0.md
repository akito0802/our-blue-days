# PROLOGUE — 始まりの曲
Q001–Q030 approved 2026-12-22. Draft integration, not a public release.
## Content
- 20 scenes, 80 displayed narrative lines per play, 20/35/15/10 by chapter.
- Nine choices of three alternatives, each with a separately authored reaction. No gameplay stat or relationship effect.
- Dream has no time or place, black screen and anonymous characters; wake at 06:30 with provisional text title.
- Fixed scene display times, arrival at 07:45 and seat at 08:00. Existing fresh state stays at 08:00 classroom, so no NPC tick, food, money, relationships or ability changes are applied by reading the prologue.
- Reuse existing conversation UI, background references, sister portraits. Parents have no portrait. Map IDs: home, residentialstreet, gate, commboard, classhall, classroom. Existing route geography confirmed by ID, exact walking route and visual assets still need browser verification.
- Text progression, typewriter toggle, auto speed, pause at choices, history, hide UI, read skip, manual/autosave state, subsequent run skip, nonmutating replay, legacy saves without a prologue field preserved.
## Verification
- Syntax check of full inline JS: PASS.
- Core logic test: 869 assertions, 3 passes selecting each alternative in every choice scene; each selected line and reply, fixed times, chapter counts, restore, no duplicate choice, initial mandatory/repeat skip. Performed before wording-only refinement.
- Full application simulated DOM test after refinement: 284 assertions (all 80 lines, scene clocks, parent/sister portrait rules, game state invariance, save normalization, replay). Existing core self-test reported pass and existing Q43 annual timetable checks reported 693. No errors in simulated execution. No real browser/IndexedDB/visual asset fetch or full regression across all systems.
## Release gates
- EVENT 0001 is still a separate unfinished long-form event. Handoff state is explicitly pending-event-0001. At present preview returns to the initial classroom with anonymous narrator line, not the fully implemented mandatory 24-choice encounter. No claim of seamless encounter completion, free-seat state integration or 24-item end-to-end verification.
- Preserve main version v0.45.10.8; no merge until EVENT 0001 handoff and actual-browser/IndexedDB tests pass. Audio and high-resolution title image deferred by approval.
- Data source data/prologue.json; identical inline data is bundled in index.html for standalone loading.
