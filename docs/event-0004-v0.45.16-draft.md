# EVENT 0004 / v0.45.16 candidate — 桜庭美咲 第1章
## Approved scope
Q001–Q050 採用済み。入学式当日放課後、昇降口から自宅付近まで。幼なじみの再会（初対面ではない）。同行拒否・途中終了を許可。BGM本体は全キャラ・全場面の音楽制作工程に延期。告白・交際・休日デート等は後続章用であり今回実装しない。
## Current draft
- 24 initial actions, 15 approved initial indicators, refusal/early departure, 5 location stages, 15 endings with provisional thresholds, independent friendship and latent romance, S/A/B/C/D rank.
- 60 normal and 40 conditional original draft scripts with registered-ID validation. Exact approved topic lists unavailable in retrieved context, so titles/scripts are provisional, not confirmed exact Q012/Q026 coverage.
- Integrated draft UI at entrance/gate or school departure after EVENT 0003, first day 15:00–18:30. Existing place IDs and sprites, dialogue/selection, history, result, autosave/manual save and restore. Time advances at completion in legacy model; displayed event time follows actions. Route is provisional and needs map verification. 
- Legacy relations retain pre-event values and receive earned deltas only; chapter-specific 15 initial indicators are separate from the legacy global relationship model. This compatibility decision needs final validation.
- Read-only completed history in collection (single reached ending per save, not complete multi-ending replay). Home message only if Misaki already in contacts; following morning greeting conditional. Promise flag and memory entry, not full appointment scheduling. 
- Future chapter IDs/titles 50 in event-0004-future.json, inactive.
## Tests executed
- JavaScript syntax check for new UI and index inline script; domain smoke checks with 24 initial actions, registered topic choices, duplicate/forged ID rejection, refusal, repair, log roundtrip. 15 concrete ending witnesses verified in JavaScript.
- CI includes node test; extended Chromium script covers transition from EVENT 0003, reload during walk, finish, no duplicate relation application and home message. Final CI/browser run must be checked separately.
## Outstanding — release blockers
- Recover exact Q012/Q026 100 topics, Q013 30 impressions, Q014 40 psychology indicators, Q019 40 expression/action list; reconcile Q020 details. Implement full authored branched conversation, exact evaluation catalog, full cues/assets and conditional logic.
- Complete time/route validation, final reply branch, active promise scheduling, full replay/collection, NPC initiative, independent initial relation model integration, sound/environment/SFX, UI options and accessibility.
- Complete all 50 Q049 quality checks; do not count partial or untested as pass. Real iPhone and public version tests not performed. No final release or main merge until scope and quality are verified.
- Current release version intentionally unchanged in index.html. PR #10 remains draft.

## Q071 formal implementation checkpoint — S target, draft-only until mandatory quality passes
Q001–Q071 authorized; Q071 all 100 criteria accepted; no new BGM, future 50 events linkage only. Do not merge before verification.
### This checkpoint
- `data/event-0004-approved.js`: Q064 exact 24 opening player/reply lines, cues, psychology labels and next steps; Q068 exact 15 endings, 45 base exchanges, conditions/cues/memory/epilogue, priority/rank thresholds; Q069 route and timings, Q067 animation timings, Q070 recall durations.
- `data/event-0004-approved-special.js`: Q061–Q063 approved special 17–40, 24 topics / 120 base exchanges / 72 third-round choices / 336 line slots. Source data only; not yet substituted into playable topic catalog.
- `data/event-0004-detail.js`: Q065 psychology 40 definitions and Q066 impression 30 definitions with approved initial values; candidate Q068 ending predicate, rank boundaries, dialogue cursor. These are isolated foundations; actual gameplay evidence integration/psychological state evolution is pending. Cursor stops on s17/s30/s40 third-round second alternate; later line adaptations remain pending.
- Draft runtime now loads approved files, uses Q064 opening dialogue and records player lines and cue. Opening 21 (other friends' plans) ends joint-walk opportunity instead of forcing invitation. Opening 22 waiting/appointment handling is still incomplete. Legacy initial deltas and one-line topic/ending runtime remain provisional.
- JS runtime execution: existing core smoke tests and legacy 15 witnesses, approved opening text 24, 72 candidate dialogue paths (including stop variants), 15 isolated predicate fixtures and precedence/rank checks passed. This is not a full browser or device test, nor proof of reachability for the new endings in gameplay.
### Release blockers as of this checkpoint
- Exact approved dialogue source Q052–Q060 (normal 60, special 01–16) not recovered in current retrieval; preserve titles/approval constraints, do not silently replace with invented dialogue. 76 approved full scripts still need exact source recovery/import.
- Integrate approved 24 special scripts and all other authored topics into live dialogue engine, individual triggers, context/branch-aware continuations, conflict and consent evidence; remove legacy provisional topic logic.
- Implement actual Q065 state evolution, decay and non-duplicating adjustments; Q066 impression updates; Q067 40 cues/assets and UI; Q068 15 endings with real evidence and reachability; Q069 8-stage route, schedule and time; Q070 memory/appointment/replay/phone lifecycle.
- Full Q071 100-item acceptance checks, regression tests, actual iPhone confirmation and public verification outstanding. Main version stays 0.45.15. No S/A grade until required tests pass.

## Q071 continuation — schema 2 playable draft
- Reattempted Q052–Q060 source recovery: adoption summaries only, exact wording still unavailable. Canonical IDs/titles 60 normal + 40 special registered. Exact sources remain 24 special (17–40); 76 missing (normal 60, special 01–16). 49 corresponding old normal single-exchange previews explicitly marked ［仮］; 27 entries have no playable script. No invented approval.
- Schema-2 runtime is connected to index/UI for new starts; schema-1 logs use original engine. Approved walk specials support five exchanges, 3 options at exchange 3, stop variants, intermediate save/replay. Shared cursor and import validation for later recovered normal/early special scripts. Home-only s40 excluded from walk; phone implementation pending.
- 40 psychology and 30 impression slots initialized; mapped effects, bounded stats, deduplication, temporary decay, causes, evidence and result UI connected. Not all individual triggers/decay/weakening rules are implemented. Temporary psychology starts at zero (provisional technical choice).
- 40 gate cases mapped, some evidence not yet obtainable through gameplay (known other girl, specific keepsake/birthday, actual misunderstanding, mutual repair, appointment checks). No fabricated promise or automatic repair. Early special missing originals not playable.
- Q068 priority predicate drives schema-2 results; approved closing dialogue and epilogue, score rank thresholds. No forced closing after refusal/early exit. Score formula provisional. 1500 deterministic action paths reached ED01,02,04,05,06,08,09,10,11,15 (10/15); ED03,07,12,13,14 remain unverified in real play paths. Separate 15/15 predicate fixtures are not reachability proof.
- Walk bounded to 1680s; normal 100s, special 150s, opening 60s, full closing 90s. Five display locations remain; Q069 eight-stage map and schedules not fully integrated. Legacy NPC time advances at completion.
- JS execution passed legacy suite, 72 isolated approved branch paths, 15 isolated predicate fixtures, 1500 deterministic schema-2 paths with exact snapshot restore and 28-minute bound, and test-only normal cursor fixture. Browser script updated; latest CI and iPhone confirmation outstanding.
- Concurrent index change preserved; no main merge, no public v0.45.16, no new BGM or future chapter implementation. Q071 full 100-item acceptance not passed.
