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
