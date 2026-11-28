# Progress and requirement-to-test checklist

Updated 2026-10-18. Current overview: [checklist.md](checklist.md). Chronological entries below retain their original test counts/status. The full accepted specification is `build-plan.md`; no accepted capability is removed by this slice. Checked items describe implemented/tested scope only. **P0 exit gate remains open until signed physical-device checks pass.**

## P0 / first slice

- [x] Preserve specification and R01–R16 traceability.
- [x] pnpm workspace, exact lockfile, Expo mobile and NestJS API.
- [x] Typed validation contracts, initial SQL migration and generated OpenAPI.
- [x] English/Kiswahili choice and translated first-workflow labels, validation and status text.
- [x] Explicit development verification codes: expiry, attempt limit, single use, resend cooldown; hashed revocable session tokens.
- [x] Local farm/default plot with nullable area/location and unknown soil/water; durable form draft.
- [x] Bundled bilingual development maize guide; no sourced production guidance claimed.
- [x] Task complete/reopen with atomic SQLite outbox and persistent device/account IDs.
- [x] Retry-safe server acknowledgement, owner/parent checks and commit-ordered pull cursor.
- [x] Two-device conflict retains both versions with explicit choice and resolution audit.
- [x] Offline task edit → SQLite close/reopen → lost server acknowledgement → retry; exactly one accepted server edit in integration test.
- [x] Storage failure rolls back local record/outbox and pull/cursor transactions.
- [x] Source/provider risks, architecture decisions, screen-state inventory and device runbook.
- [x] Strict type check, ten integration tests, Android/iOS bundle exports and lockfile dependency checks.
- [x] EAS CLI installed; Expo project linked under aaronmuseo; development and self-contained device-test profiles configured.
- [x] Android native prebuild confirms SQLCipher; local EAS iOS archive includes shared packages and excludes local data/secrets.
- [ ] Apple Developer enrollment/activation deferred for cost; Aaron selected free Expo Go on iPhone, with no Mac/Android phone available.
- [ ] iPhone registration/provisioning and reachable private HTTPS fixture API configured.
- [x] Explicit Expo Go fixture-only storage exception implemented; native encryption requirement preserved. See `expo-go.md`.
- [x] Restored Expo SDK 57.0.0 for the installed iPhone client; package compatibility, tests, manifest and iOS bundle verified.
- [x] iPhone 13 Pro Expo Go preview opens; Aaron reports completing the test setup flow and seeing the test crop guide. This validates the first-screen journey with fixture data, not signed-build encryption.
- [ ] On-phone airplane-mode task edit, app restart, reconnection and one accepted server update observed together.
- [ ] Signed Android and iOS development builds installed; iPhone 13 Pro and affordable Android checks.
- [ ] Real-device SQLCipher/key persistence, airplane mode, restart, reconnection, storage pressure and large-text/screen-reader checks.
- [ ] Actual SMS/email provider and channel ownership verification (development fixtures do not count).
- [ ] PostgreSQL Docker/production connection, deployment and backup restore drill (embedded engine tests do not count).
- [ ] Provider permission, coverage, price/data quality and editorial/translation review.

## Accepted requirements retained

| ID | Phase | Current evidence and next gate |
|---|---|---|
| R01 | P1 | Fixture OTP/password/session/rotation implemented; real verified channels, linking/recovery and deferred sign-in checks remain open |
| R02 | P1 onward | Bilingual shell, units/settings/bottom navigation implemented; full terminology/accessibility review pending |
| R03 | P2 | Farms/plots, selection/names, areas and soil/water/pH records implemented; pins, full resources/conditions and subdivision remain open |
| R04 | P2 | Dated area history and manual owned/leased/unknown tenure implemented; sales, split/merge/lineage and full lease workflow pending |
| R05 | P3 | Explicit test guide only; 20 reviewed crops (5/10/5), varieties, comparisons/custom entries pending |
| R06 | P3 | Source register started; admin, publication, translations/versioning/citations workflow pending |
| R07 | P4/P6 | Suitability and evidenced planting windows pending; no recommendations fabricated |
| R08 | P4/P5 | Existing/perennial/intercrop and repeated harvest model pending |
| R09 | P4 | Task toggle in slice; editable schedule, checklist and local/in-app reminders pending |
| R10 | P4 | Area conversion tested; seed, rotation and machinery tools pending |
| R11 | P5 | Optional finance, allocations, harvests/sales, break-even/dashboard pending in full |
| R12 | P6 | Weather provider candidates documented; cache, seasonal context, alerts pending |
| R13 | P7 | Market/grade/broker/seasonal/offer features pending; no unverified data published |
| R14 | P7 | Price history, follows and alerts pending |
| R15 | All | Durable local writes, retry/conflict tests; guide transfers, tombstone lifecycle and all-domain sync pending |
| R16 | All | Isolation and reliability tests, CI/runbooks; privacy flows, backup restore, accessibility/device release gates pending |

## Verification record

Automated tests are in `tests/slice.test.ts`: restart/lost acknowledgement; cross-owner access; two-device conflict; edit during in-flight sync; atomic rollback; OTP/session lifecycle; input validation/idempotency/units/translations. They run real SQLite and embedded PostgreSQL with the Nest HTTP boundary. Native encryption and physical device behavior are explicitly outside these tests.

Use `pnpm check` and mobile export to reproduce the latest verification. Build/export results and any remaining toolchain issues are recorded in `docs/validation.md`.

## Next implementation order

1. Finish signed-device P0 gate and qualify messaging providers with test credentials.
2. P1 real identity/session flows, admin protection, full shell/settings, sync recovery and operational hardening.
3. P2–P8 in the specification's order. Public launch still requires all R01–R16, including unavailable-data states. Android first, iOS maintained, Kenya, one owner/account, English/Kiswahili, open registration and free initial access remain accepted.

Deferred items remain exactly those listed in specification section 2; none are smuggled into this slice.

- [x] Retry sync now shows progress and its result beside the button in English/Kiswahili; prevents repeated taps during sync. API health checked successfully. Phone confirmation of this feedback and offline reconnection remains pending.

- [x] Aaron observed offline detection and brief syncing on the iPhone. Added last successful sync timestamp (including seconds) beside Retry sync; server-confirmed offline edit/reconnection remains pending.

- [x] Aaron confirmed the iPhone Expo Go Retry sync feedback and successful-sync timestamp work after testing online/offline feedback. This confirms the observed UI flow; signed-build encryption and offline restart gates remain open.

- [x] Pending task changes now show Waiting to sync directly on the task card and beside Retry sync, independently of network progress/error feedback. Typecheck passed. Aaron reported the prior waiting status was not visible; offline task-change confirmation remains pending.

- [x] Aaron confirmed the offline task edit and visible Waiting to sync status work after the task-card feedback update. Reconnection of this pending edit still needs user confirmation.

- [x] iPhone 13 Pro Expo Go offline-edit/reconnection test passed by Aaron's confirmation: task changed offline, Waiting to sync appeared, reconnecting and Retry sync preserved the edit, status became Synced, and the successful-sync timestamp updated. App restart, server-side duplicate-count verification, and signed-build encryption remain separate unverified gates.

- [x] Prepared GitHub-facing README with current scope, local setup, architecture, verification limits, and documentation links. Expanded .gitignore for environment secrets, signing material, local databases, generated native projects, builds, and logs; verified safe examples and lockfile remain includable. No GitHub repository creation or push performed.

## Continuation review — 2026-10-11

- [x] Reviewed current implementation and accepted phase gates; recorded the next credential-free P1 workflow in [next-slice.md](next-slice.md).
- [ ] Implement the bilingual navigation/persistent-settings slice and its acceptance checks. P0 native/device/provider gates remain open.

## P1 navigation and settings slice — 2026-10-11

- [x] Six bilingual routes: Home, Farm, Crops, Tools, Markets, More; wrapped navigation stays visible while content scrolls.
- [x] Shared provider owns the session/repository/sync lifecycle across routes. Existing record IDs, database filenames and schema remain compatible.
- [x] Home retains the task, Farm shows/setup the farm, Crops contains the labelled fixture guide, Tools/Markets explicitly show unavailable states.
- [x] More provides language, account-local area-unit preferences, retry/last-sync feedback, conflict resolution and guarded sign-out.
- [x] Acres/hectares/square metres use canonical square metres; unfinished drafts keep their entry unit, including legacy acre drafts.
- [x] Network, server failure, expired session and rejected-record feedback are distinct and translated.
- [x] Thirteen integration tests pass, including reopened preferences/drafts and unchanged record/outbox assertions.
- [ ] iPhone smoke test for the new navigation/settings UI; translation and screen-reader/large-text review remain open.

Language remains a device preference (existing SecureStore key); area units and farm drafts are isolated per account. No new services, credentials, production authentication, or reviewed crop data have been enabled. P0 native gates and full P1 acceptance remain open.

- [x] P1 slice validation: TypeScript, 13 integration tests, Android/iOS Expo exports passed. Phone smoke test remains open.

- [x] Moved all six destinations into a fixed bottom navigation bar with symbols, translated labels, selected/pressed states and safe-area spacing. At larger system text sizes it wraps to two rows. Typecheck passed; phone appearance confirmation pending.

## P1 password/session slice — 2026-10-11

- [x] Password setup/change and password sign-in for existing fixture phone/email accounts; hashed passwords, recent-authentication requirement, persisted attempt limits.
- [x] Short-lived opaque access tokens, hashed rotating refresh tokens, reuse detection and family revocation.
- [x] Mobile renewal coalesces concurrent failures and saves credentials securely before retry; offline records remain available.
- [x] Additive migration 002, code-delivery interface with fixture adapter, updated OpenAPI and bilingual security UI in More.
- [ ] Phone password setup, sign-out/sign-in and renewal smoke test.
- [ ] Real SMS/email providers, verified-channel linking/recovery, admin and full P1 acceptance remain open. See auth-sessions.md.

- [x] Password/session validation: 22 tests, typecheck and Android/iOS exports passed; additive legacy migration verified.

- [ ] Aaron reported a blank password sign-in button label. Both translation keys are present; restarted Metro with a cleared cache to rule out stale shared translations. Phone confirmation pending.

- [x] Added immediate English/Kiswahili sign-in validation beside identity/password/code fields, preserved separate code-only login, cleared obsolete challenges when identity changes, and placed server errors/progress within the sign-in form. Typecheck and focused validation tests run; phone confirmation pending.

## Farm management slice — 2026-10-11

Aaron asked to proceed with farm work and defer remaining sign-in work. R01 remains accepted; its outstanding requirements and phone checks are retained.

- [x] Multiple farms using the existing account-isolated records/outbox and one fixture task per farm.
- [x] Selected farm persists locally per account; Home shows the matching farm's task.
- [x] Farm tab lists/selects farms and creates new farms with saved name/area drafts and the current unit policy.
- [x] Rename a farm offline, preserving its ID, area, plot reference and task links; draft name retained locally until saved.
- [ ] Phone smoke test: add a second fake farm, switch farms, rename offline, reconnect and sync.
- [ ] Full P2: explicit plot entities/subdivision, resources/conditions/map, land tenure, dated area revisions and split/merge/sale remain planned.

Area editing is reserved for the revision/history workflow. No farm data is deleted and no new agronomy is supplied.

- [x] Farm slice validation: typecheck, 25 tests, Android/iOS bundle exports pass. Sign-in follow-up remains deferred at Aaron's request; phone farm-flow check pending.

## Next-session reminder — 2026-10-11

- [ ] Aaron reports some app items are missing/not visible on his iPhone; affected screens and cause not yet identified. Remind him when resuming, reproduce and fix before more feature work. See resume.md.
- Session stopped at Aaron's request; he will commit/push himself. Sign-in follow-up remains deferred.

## Farm visibility follow-up — 2026-10-12

- [x] Aaron identified missing Add farm/Edit farm name controls. Moved both actions above farm lists/details and positioned forms immediately after actions; compact preview notices retain fixture/unencrypted warnings and expandable details.
- [x] Expired-session reauthentication is shown in More while cached Farm screens remain accessible; keyboard inset handling added. Typecheck passed.
- [ ] Phone confirmation: Farm actions visible and usable after full reload. Historical undefined-function runtime error observed in Metro; no stack/root cause available, so this is not claimed resolved merely from source checks.

- [x] Clean-cache Expo iOS preview rebuilt and served successfully (manifest/bundle HTTP 200). Awaiting Aaron's Farm visibility confirmation.

## Farm-area revision slice — 2026-10-12

- [x] Change farm area from the Farm actions; draft retains unit, amount, effective date and reason across restart.
- [x] Dated correction/expansion/reduction revisions preserve a baseline (original date unknown), stored in square metres and displayed in the selected unit.
- [x] Offline outbox persistence, immutable accepted history, retry deduplication, date/reason validation and explicit conflict handling.
- [x] Keeping a conflicting local area appends today's correction to server history; both original versions remain in the resolution audit.
- [x] Typecheck, all 28 tests, OpenAPI generation and Android/iOS exports passed.
- [ ] Phone: confirm Add/Edit/Change area buttons visible; save an area revision offline, reload, reconnect and confirm sync/history.
- [ ] Full P2 plot/resource/tenure/split/merge/sale work remains open. Existing requirements and deferred sign-in work are preserved.

Prototype history limit: 100 entries including baseline. No old entries are discarded. No credentials or external agronomy data are required for this local fixture slice.

## Plot naming and selection slice — 2026-10-12

Aaron replied “ok perfect” after the farm-area handoff and authorized this next slice. This records his acceptance; it does not imply every detailed device test was run.

- [x] Explicit plot records with immutable farm links and server ownership checks.
- [x] New farms atomically create a default plot; legacy farms keep their reserved default ID and materialize it when named, without rewriting existing farm/task records.
- [x] Add/name/select plots offline, persist per-farm selection and name drafts; retain conflict versions for explicit resolution.
- [x] English/Kiswahili plot controls and unknown area/soil/water states. Farm totals remain independent; no copied or invented plot measurements.
- [ ] Phone: add and rename a plot offline, reopen, switch farms/plots and reconnect to sync.
- [ ] Plot areas/revisions/subdivision, lineage, tenure, resources and map integration remain open. Sign-in follow-up remains deferred.

No new credentials or verified external data are needed for this slice. Map and agronomy integrations remain unconfigured.

- [x] Plot slice validation: all 31 tests and typecheck pass, OpenAPI regenerated, Android/iOS exports pass. Phone plot check pending.

## Control clarity — 2026-10-12

- [x] Replaced ambiguous outlined plot actions with filled rounded buttons; secondary actions use a tinted rounded style.
- [x] Shared text fields use a neutral fill, small corner radius and stronger bottom border; selection rows use radio markers on Farm/Plots/area reasons and a selected side indicator.
- [x] Shared pressed/disabled feedback for actions; added visible new-password label. Typecheck passed.
- [ ] Aaron to confirm distinction and readability on iPhone.

## Plot areas and dated revisions — 2026-10-12

- [x] Aaron accepted the clearer controls (“ok nice”); retain this visual distinction.
- [x] Plot area editor uses the selected unit, persisted draft, effective date and reason; baseline and previous values remain in history.
- [x] Local and serialized server checks keep measured plot totals within a known farm area. Unknown farm/plot areas are not invented; totals summarize only measured plots.
- [x] Concurrent over-allocation retains the rejected local version for explicit conflict recovery. Farm reduction also checks recorded plot totals.
- [x] Legacy default plots materialize atomically before the first measurement. Plot conflicts preserve accepted history when keeping a local area.
- [x] Typecheck and all 34 tests pass; OpenAPI regenerated.
- [ ] Phone: record plot area offline, reopen, sync; test a total exceeding farm area and inspect history.
- [ ] Subdivision/split/merge and lineage, sale/inactivation, tenure, resources/conditions and maps remain open. No surveyed-boundary or overlap verification is claimed.

No new provider credentials or verified external data are required. All accepted requirements and deferred sign-in work remain preserved.
- [x] Plot-area Android/iOS exports and local preview/API checks passed.

## Save/label report and rendered UI checks — 2026-10-12

- Aaron reports plot-size text missing and Save not closing the editor. Fresh desktop component preview displays the label and saves 5,000 m², closes, and reopens with the saved value. Native issue remains pending confirmation after a clean Expo reload; stale runtime is a hypothesis, not a proven root cause.
- [x] Added reusable pnpm ui:preview (real AreaEditor/styles/translations/domain validation, mocked app state and storage; no production account/data). Inspected at 390px container width and checked required-field feedback and valid-save interaction.
- [x] Corrected required-area validation wording; typecheck passed.
- [x] Recorded mandatory rendered UI checks in AGENTS.md.
- [ ] Aaron to retry in freshly reopened Expo Go and confirm label/save.

## Soil observation slice — 2026-10-18

- [x] Recorded Aaron’s final confirmation that the previous save/label issue worked after the reload. Earlier pending entries are historical; no additional unreported device checks are inferred.
- [x] Optional plot soil type, texture/fertility notes and valid past/today observation date, labelled self-reported. Unknown remains an explicit choice.
- [x] Separate immutable history records, offline draft/save, owned farm/plot parent checks and retry deduplication. No inferred lab result or agricultural advice.
- [x] Typecheck and all 36 tests passed; OpenAPI updated.
- [x] Rendered actual SoilObservations component at 390px through React Native Web with fake state; checked labels, date rejection, valid save and visible history.
- [ ] Physical-phone soil form/keyboard, offline restart and reconnect check.
- [ ] Soil lab results/pH, water/resources/conditions, copy-with-provenance, tenure and split/merge/sale/map work remain accepted and pending. Sign-in follow-up stays deferred.

This slice needs no external credentials or verified data. Provider-backed integrations remain unconfigured.
- [x] Soil slice Android/iOS exports passed; preview restarted on 192.168.1.11.

## Water observation slice — 2026-10-18

- [x] Plot-specific dated water snapshots: unknown/no source/known distinction, multiple sources, overall supply reliability and optional source/seasonal-shortage notes.
- [x] Self-reported immutable history, persisted drafts, offline save/retry and matching owned farm/plot validation.
- [x] Typecheck and all 38 tests passed; OpenAPI regenerated.
- [x] Rendered actual component at 390px with fake state: caught and fixed unselected default, checked Unknown, required-source error, rainfall+borehole selection, seasonal reliability, save closing form, history, reset and Cancel. Screenshot .local/water-ui-check.png.
- [ ] Physical iPhone keyboard/offline restart/reconnect check.
- [ ] Shared farm-wide water source entities, source-specific reliability, irrigation coverage/storage/pumping costs, soil labs and all other accepted P2 requirements remain pending. Sign-in remains deferred.

No credentials or external verified data required; no supply, safety or irrigation coverage is inferred from these observations.
- [x] Water slice mobile exports passed; clean Expo Go restart prepared at the same QR address.

## Soil-test pH records — 2026-10-18

- [x] Dated per-plot pH report entries, optional lab/report reference, separate from visual observations and explicitly not independently verified.
- [x] Immutable history, persisted drafts, offline save/retry and owned parent checks. Blank/out-of-range/nonfinite pH and future dates rejected.
- [x] Rendered form checked at 390px: blank/15 pH errors, decimal-comma 6,5 saved as 6.5, reference retained, form closes, reopens empty, Cancel works. Screenshot .local/soil-test-ui-check.png.
- [ ] Phone keyboard/offline restart/reconnect confirmation.
- [ ] Other lab analytes/methods/report attachments, verified lab integration and advice remain pending; no fertiliser/lime calculation is introduced. All other accepted scope and deferred sign-in work remain open.

No new credentials are needed for manual report entry. Future lab integration would require a provider and verified data.
- [x] Soil-test validation: typecheck, all 39 tests, OpenAPI generation and Android/iOS exports passed.

## Plot tenure and consolidated checklist — 2026-10-18

- [x] Added docs/checklist.md as the current done/pending overview; updated R01–R04 traceability while retaining chronological evidence.
- [x] Plot tenure owned/leased/unknown, effective date, optional lease dates and notes; independent immutable snapshots with offline drafts/save/retry and owned parents. End-before-start and future effective dates rejected.
- [x] Rendered actual tenure component at 390px using fake state: Unknown default, conditional lease fields, invalid date ordering, save closes form, retained dates/notes, reset and Cancel. Screenshot .local/tenure-ui-check.png.
- [ ] Phone tenure keyboard/offline restart/reconnect check.
- [ ] Lease costs, reminders, harvest-over-lease acknowledgement, sold/inactive handling and split/merge/lineage remain open. No ownership verification or account transfer is implied.

Manual tenure entry requires no new credentials. All accepted scope and deferred sign-in work are preserved.
- [x] Tenure validation: typecheck, all 40 tests, OpenAPI generation and Android/iOS exports passed.

## Tenure date pickers and lease pricing — 2026-10-18

- [x] Expo-compatible native date picker 9.1.0: iOS native wheel in a sheet with Done/Cancel, Android system dialog; browser date input for preview. Optional lease dates can be cleared; effective date capped at today. Calendar-only values use local calendar components without UTC shifts.
- [x] Optional KES agreed rate per acre/hectare/square metre/whole plot, monthly/yearly/seasonal/whole-lease period. Blank cost stays unknown and zero means no charge.
- [x] Money stored as integer minor units plus original decimal precision, currency, basis, period and area snapshot. Exact integer-rational estimates round once; changing current plot area cannot rewrite old estimates. No payment/expense is posted.
- [x] Typecheck and all 42 tests passed on rerun after one transient test-server connection reset. OpenAPI regenerated; Android/iOS exports passed.
- [x] Actual tenure form rendered at 390px with browser date controls: date save/clear, draft restoration, invalid precision, live estimate, monthly per-acre save/history, reset and Cancel checked. Fixed browser date-event propagation found during testing.
- [ ] Native iPhone wheel/Done/Cancel, date preservation, keyboard and offline priced tenure phone checks.
- [ ] Lease reminders and harvest-beyond-lease acknowledgement remain pending.

Native picker references: https://docs.expo.dev/versions/latest/sdk/date-time-picker/ and https://github.com/react-native-datetimepicker/datetimepicker . No new credentials required.

## Explicit soil copying with provenance — 2026-10-18

- [x] Choose an existing soil observation from another plot in the same farm, review/edit a copied draft and explicitly Save. Source stays unchanged; copied/self-reported label and immutable source record ID remain visible in history. No proximity inference or lab-result copying.
- [x] Backend/local checks require an available same-farm, different-plot source owned by the account. Copied provenance is mandatory for copied records and forbidden on fresh self-reports.
- [x] Typecheck and all 44 tests passed; OpenAPI regenerated. Tests cover edited copies, offline restart/lost acknowledgements, source retention and invalid/cross-owner provenance.
- [x] Rendered actual component checked: source choice, populated values, edit/save/history label, Cancel/draft restoration and fresh-observation reset. Screenshot .local/soil-copy-ui-check.png.
- [ ] Phone copied-draft/offline restart/reconnect check.
- [ ] Copying other condition types and broader farm-wide/shared resources remain pending. All other accepted requirements and deferred sign-in work retained.

No credentials or external data needed.
- [x] Soil-copy Android/iOS exports passed.

## Plot slope, drainage and access — 2026-10-18

- [x] Dated plot-condition snapshots for slope, drainage, road/vehicle access and optional notes, with explicit unknown defaults and self-reported labelling.
- [x] Persistent drafts, offline history/retry, matching owned farm/plot validation and immutable accepted snapshots.
- [x] Typecheck and all 46 tests passed; OpenAPI regenerated.
- [x] Actual component rendered at 390px with fake state: unknown defaults, date rejection, selections, valid save/history, reset, long-label wrapping and Cancel checked. Uses shared native date selector on iOS/Android; browser date control was the inspected surface.
- [ ] Native phone form/keyboard/offline restart/reconnect check.
- [ ] Copying these conditions, map pins, active/sold states and other shared resources remain pending. All accepted requirements and deferred sign-in work retained.

No new credentials or external verified data required. No surveyed slope or guaranteed access is inferred.
- [x] Plot-condition Android/iOS exports passed.

## Shared water-storage resources — 2026-10-18

- [x] Farm-wide named water-storage records with optional capacity in litres/cubic metres, original unit/precision retained and canonical litres. Optional multi-plot links and notes; capacity is explicitly distinct from available water.
- [x] Offline create/edit with persisted drafts, duplicate-safe retries, account/farm/plot link checks and immutable farm ownership. Two-device edits require explicit conflict recovery and retain both values in the audit.
- [x] Typecheck and all 49 tests passed; OpenAPI regenerated.
- [x] Actual resource component rendered at 390px with fake state: name/zero validation, cubic-metre/litre equivalent, multi-plot selection, successful add/edit, Cancel protection and draft restoration checked. Screenshot .local/water-storage-ui-check.png.
- [ ] Phone resource add/edit/offline restart/reconnect check.
- [ ] Water-source entities, actual irrigation coverage/methods/pumping costs, remaining resources and other accepted requirements remain pending. Sign-in follow-up remains deferred.

No provider credentials or external verified data required. Plot links do not infer irrigation coverage or safety; stock movement/current water inventory remains outside this slice.
- [x] Shared storage Android/iOS exports passed.

## UI audit and cleanup — 2026-10-19

- [x] Audited Farm/plot UI and shell code; findings and retained follow-ups in ui-audit.md.
- [x] Farm summary before plots, expandable plot details/history, removal of misleading unknown summaries and roadmap clutter, contextual storage help.
- [x] Combined Farm component preview exercised: toggles, draft retention/save, plot switching, management open/cancel and storage add/edit/cancel. Narrow/390px desktop browser checked; fake repository, not native-device evidence.
- [x] Typecheck and all 49 tests pass. Accepted scope, saved data and deferred sign-in preserved.
- [ ] iPhone full reload: section labels, scrolling, keyboard, VoiceOver/large text and draft preservation.

- [x] Cleanup Android/iOS exports pass; full web export limitation recorded in validation.md.

## UI refinement — 2026-10-21

- [x] Shared semantic light/dark palettes, five-size typography, 4pt spacing, radius/border/target tokens; system appearance and native status-bar colors.
- [x] Shared Button and static accessible Skeleton; token-driven form/selection/card styles across existing screens. Quiet secondary actions, non-moving pressed feedback, text-only navigation with two rows on narrow screens.
- [x] Full-shell browser harness with explicit fake data and light/dark/loading/pending/error/empty previews. Typecheck and all 49 tests pass (integration tests need loopback permission).
- [x] Chrome React Native Web rendering inspected at 390px, 320px and desktop; English/Kiswahili and both palettes. Farm rename validation/save, add/cancel, area editor/cancel, soil collapse/reopen/save, tenure lease fields/cancel, storage validation/add/edit/cancel, water-source validation, pH validation, conditions open/cancel, navigation, Home completion, loading/pending/error/empty states exercised.
- [x] Palette contrast checked: text pairs >= 4.5:1; input boundaries >= 3:1. Native Android/iOS exports pass. Browser full-app export still has the previously documented SQLite WASM limitation.
- [ ] Physical iPhone full Expo Go reload: Add farm/Edit farm name visibility, native date selector, dark/light appearance, keyboard, large system text and VoiceOver. Browser fixtures do not establish native/offline persistence behaviour.

No accepted requirements removed. Sign-in follow-up remains deferred. Two-row mobile navigation trades vertical space for readable labels and >=48pt targets. Long histories still need pagination in later work. Evidence: `.local/design-refinement.png` (desktop browser, fake repository).

## Shared water sources — 2026-10-21

- [x] Aaron confirmed Add farm and Edit farm name are visible and working after reopening Expo Go. This resolves the missing-controls entry check; no additional device behaviour is inferred.
- [x] Named farm-wide water-source records: type, explicit unknown reliability, optional multi-plot links, details and seasonal shortages. Existing dated plot observations and storage remain independent.
- [x] Offline add/edit, retained form drafts, atomic outbox, retry deduplication, immutable farm parent and owned same-farm plot validation. Two-device conflicts preserve both versions for explicit recovery.
- [x] Typecheck and all 52 tests pass; OpenAPI regenerated. Tests cover restart/lost acknowledgement, edits/unknowns, parent/owner/schema rejection and conflict resolution audit.
- [x] Actual full-shell React Native Web preview with fake repository: name error, type/reliability selection, two plot links, notes/save, edit/save, Cancel/draft restoration, both languages and light/dark inspected. Screenshot .local/water-source-ui.png.
- [ ] Native phone source keyboard/offline restart/reconnect/accessibility check after full Expo Go reload.
- [ ] Irrigation methods/coverage/pumping costs and remaining P2 requirements remain open. Sign-in remains deferred; all R01–R16 retained.

No credentials or external verified data are required. Source links indicate use, not measured volume, irrigation coverage or safe water.

- [x] Shared-source Android/iOS bundle exports passed.

- [ ] Follow-up blocker: Aaron reports black screen/render errors involving pick. Clean Expo restart initiated; exact native error/stack and reload outcome pending. Do not claim native source workflow passed; see validation.md.

- [x] Aaron confirms the app loads and works on iPhone after clean Expo restart and corrected LAN QR (192.168.1.8). Current render/connection blocker cleared; original pick-exception root cause unproven. Detailed source/offline/accessibility checks remain pending.

## Irrigation methods and coverage — 2026-10-21

- [x] Dated plot irrigation snapshots: unknown/no irrigation/known methods, multiple methods, optional irrigated area and notes. No irrigation stores zero; blank known coverage remains null/unknown. Overlap is counted once, not summed by method.
- [x] Immutable history, offline drafts/outbox/retry, matching owned farm/plot and future-date validation. Plot-area snapshot is captured when saved, and coverage must fit it. Server verifies that snapshot exists in the plot's current or historical areas, allowing valid offline saves after another device changes plot size.
- [x] Area-entry draft retains its unit; canonical square metres and saved plot area preserve percentages across later revisions. No inferred coverage from source/storage links or water quantity advice.
- [x] Typecheck, 55 tests, regenerated OpenAPI and Android/iOS exports pass.
- [x] Rendered full-shell browser with fake repository: required-method error, area exceeding plot error, multiple methods, Cancel/draft restore, successful save/history, explicit no-irrigation and unknown states, English/Kiswahili, light/dark and 390px layout checked. Evidence .local/irrigation-ui.png.
- [ ] iPhone native form/date picker/keyboard and offline restart/reconnect check after full Expo Go reload.
- [ ] Pumping costs, links from irrigation records to specific water resources, remaining machinery/labour/infrastructure and land workflows remain pending. All accepted R01–R16 and deferred sign-in remain retained.

No credentials or external verified data needed. These records are self-reported and do not verify water quantity/safety or surveyed area. Native services were stopped before shared-schema changes and restarted with a clean cache at the verified 192.168.1.8 address.

## Pumping estimates and area repair — 2026-11-11
- [x] Optional KES pumping-rate estimates per hour, session or month, retained with dated irrigation snapshots. Blank means unknown; zero means no charge. Original amount text and exact minor units are retained. No usage estimate or expense is posted.
- [x] Compatible with older records/drafts; validation rejects invalid precision, mismatched money values and costs on unknown/no-irrigation observations. Restart/lost-acknowledgement retry integration coverage added.
- [x] Repaired regressed farm-only area editor: plot routing, current theme styles and distinct farm-area component key (save/cancel previously could retain a stale form).
- [x] Browser component preview: rate validation, draft cancel/reopen, save/history; dark form at 390px; plot-area save and farm-area save/cancel. Native keyboard, date picker and device persistence are not established by these checks.
- [ ] iPhone full Expo Go close/reopen, pumping-rate save, offline restart and reconnect acceptance.
- [ ] Actual pumping usage, expense allocation, irrigation/resource links and remaining P2 requirements remain open. Sign-in remains deferred. No new credentials or verified external data are needed for this manual estimate.

## Irrigation resource links — 2026-11-11
- [x] Optional explicit links to same-farm shared water sources/storage on known-method irrigation records. Empty/absent means not recorded; no automatic resource plot-link, volume, availability or safety inference.
- [x] Immutable record IDs preserve links through resource renaming. History explicitly shows current names; unavailable IDs remain visible. Older records/drafts remain compatible. Stale draft selections can be unchecked before saving.
- [x] Local/API validation rejects missing, wrong-kind, other-farm, other-owner and duplicate links. Restart/lost-acknowledgement retry and rename coverage included; typecheck and all 57 tests pass. OpenAPI and Android/iOS exports pass.
- [x] Browser component preview (fake repository): empty guidance, source/storage creation, select/deselect both links, Cancel/reopen, save and history checked at 390px. Evidence .local/irrigation-links-ui.png. This does not establish native keyboard or device persistence.
- [ ] Phone full Expo Go close/reopen, select source/storage in Farm → Irrigation, save/history, offline restart/reconnect acceptance.
Remaining P2 machinery/labour/infrastructure, land lifecycle and full usage/expense allocation remain open. Sign-in remains deferred; all accepted R01–R16 requirements retained. No external credentials or verified data needed for these self-reported links.

## Basic machinery access — 2026-11-11
- [x] Farm-wide equipment add/edit: name, owned/hired/shared/unknown access, available/unavailable/seasonal/unknown availability, optional attachments, transport notes, general notes and explicit multi-plot links.
- [x] Durable drafts, offline outbox/retry and explicit conflict recovery. API enforces ownership, immutable farm and same-farm plot links; availability is self-reported, not a booking or suitability assessment.
- [x] Typecheck, 59 tests, OpenAPI and Android/iOS exports pass. Tests cover SQLite restart/lost acknowledgement, concurrent edits and conflict audit, invalid fields/plot links and cross-account/farm rejection.
- [x] Rendered browser component preview with fake repository: empty-name error, Shared/Seasonal choices, attachments and plot link, Cancel/reopen draft, save, edit availability to Available, save/close, dark-mode Cancel and 390px layout checked. Evidence .local/machinery-ui.png.
- [ ] Phone full Expo Go close/reopen; Farm → Machinery & equipment → Add equipment, edit/save, keyboard and offline restart/reconnect acceptance.
- [ ] Machinery hire/operating costs, labour/budget, infrastructure and other accepted P2 requirements remain open. Sign-in remains deferred; all R01–R16 preserved. No credentials or external data needed for these self-reported records.

## Basic labour availability — 2026-11-14
- [x] Farm-wide named labour teams: explicit unknown/available/unavailable/seasonal availability, optional whole-number worker count, skills/tasks, notes and same-farm plot links. Blank count means unknown; zero means no workers. No work-rate or booking inferred.
- [x] Durable validated drafts, offline outbox/retry, immutable farm parent and explicit conflict recovery. Local/API validation rejects invalid counts, foreign plots/accounts and duplicate links.
- [x] Typecheck and 61 tests pass, including restart/lost acknowledgement, null versus zero count, concurrent edit conflict recovery and ownership validation. OpenAPI and Android/iOS exports pass.
- [x] Browser component preview at localhost:8095 (fake repository): empty-name and fractional-count errors, valid count, availability and plot choice, Cancel/reopen draft, save/close, edit/save and dark Cancel checked; light/dark 390px inspection. Evidence .local/labour-ui.png. Native keyboard/device storage not established by these checks.
- [ ] iPhone full close/reopen and Farm → Labour & teams → Add labour team, save/edit, keyboard and offline restart/reconnect acceptance.
- [ ] Labour rates, productive capacity/work-rate, planting budgets, machinery hire/operating costs, infrastructure and other accepted P2 requirements remain open. Sign-in remains deferred; all R01–R16 preserved. No credentials or external verified data needed for these self-reported records.

## Basic infrastructure — 2026-11-20
- [x] Farm-wide facilities: electricity, greenhouse, fencing, general storage, other/unknown; named records, unknown/available/unavailable/limited availability, access constraints, notes and optional same-farm plot links. General storage is distinct from water tanks; no capacity, safety or suitability inferred.
- [x] Validated drafts, offline outbox/retry and explicit conflict recovery. API checks owner, immutable farm, valid fields and plot links.
- [x] Typecheck, 63 tests, regenerated OpenAPI and Android/iOS exports pass. Tests cover restart/lost acknowledgement, concurrent edits/conflict audit, access notes, invalid categories/lengths, wrong farm/account and duplicate links.
- [x] Browser component preview (fake repository) at localhost:8096: missing-name error, General storage/Limited/plot choices, access notes, Cancel/reopen draft, save/close, edit availability, dark Cancel and 390px layout inspected. Evidence .local/infrastructure-ui.jpg. This is not native-device acceptance.
- [ ] iPhone full Expo Go close/reopen, facility add/edit, keyboard/scroll and offline restart/reconnect acceptance.
- [ ] Maps, land split/merge/sale/inactive workflows, lease reminders, expanded lab/copy support, resource rates/costs/productive capacity and other P2 requirements remain open. Sign-in stays deferred; R01–R16 retained. No external credentials or verified data needed for this self-reported slice.

## In-app lease reminders — 2026-11-20
- [x] Home lists lease end dates within 30 days (inclusive), today and past dates across all farms/plots. It also surfaces unknown end dates and ambiguous same-day tenure records for review. Uses latest effective-date records, ignores future observations and superseded leases; newer owned/unknown tenure suppresses stale lease reminders.
- [x] Open plot action selects its farm/plot before navigating to Farm; user opens Land tenure there. No automatic land status/task changes. Kenya calendar day refreshes on foreground and once per minute while mounted. No scheduled notifications, no dismiss state and no inference of legally current tenure.
- [x] Typecheck and 65 tests pass; Android/iOS exports pass. Date tests cover 30/31-day boundary, expiry/today, leap day, unknown end, supersession, future records and ambiguous same-day observations.
- [x] Browser component preview (fake repository): empty Home, saved upcoming lease, Home reminder, navigation from another selected plot back to reminder plot, light/dark phone-width layout inspected. Evidence .local/lease-reminders-ui.jpg. Native foreground/keyboard/device persistence checks remain pending.
- [ ] Phone full reload, Home reminders and correct plot navigation; foreground across date change.
- [ ] Scheduled phone notifications/preferences and harvest-beyond-lease acknowledgement remain pending; full lease-reminder requirement is not marked complete. Land split/merge/sale/inactive, maps, remaining fields/costs and P3–P8 remain open. Sign-in deferred and R01–R16 preserved. No credentials/verified external data needed for this derived in-app list.

## Plot inactivation in progress — 2026-11-28
- [x] Added dated inactive status, preserved plot records and excluded inactive plot area from current capacity checks. Typecheck and 66 tests passed before final small legacy and selection fixes.
- [ ] Rendered UI verification and iPhone Expo Go reload, date picker, cancel/save, plot switching and offline sync remain pending. Preview browser could not reach the local preview server.
- [ ] Complete lifecycle integration, including lease reminders, reactivation/correction, partial sale, split/merge, recommendations and future task generation. Sign-in remains deferred; R01–R16 remain in scope.

## Expo SDK 58 — 2026-11-28
- [x] Upgraded Expo and its compatible dependencies to SDK 58 (Expo 58.1.0); TypeScript and iOS bundle export pass. Expo dependency check used its offline bundled map.
- [ ] Full Expo Go reload and iPhone runtime verification pending, including dated plot inactivation UI. Fixture API must be restarted with updated code; verify LAN address.

- [x] Aaron reported the Expo Go plot-inactivation phone flow works on 2026-11-28. Offline restart/reconnect still needs a separate device check.
- [x] Focused integration checks pass for legacy reserved plots, future-date rejection, synced inactive dates and server rejection of silent reactivation.
- [ ] Inactive plot lease reminders still appear; fix and inspect Home UI before considering lifecycle integration complete.

## Inactive plot reminders — 2026-11-28
- [x] Lease reminders exclude plots inactive on or before today; active plots and prior calendar dates still show eligible reminders. Typecheck and three reminder tests pass.
- [x] Browser component preview with fake records: saved a lease, observed its Home reminder, opened its plot, marked it inactive and observed the Home empty state. Inspected rendered Home at narrow browser width.
- [ ] Full Expo Go close/reopen and iPhone verification of the reminder transition and offline sync remain pending. Recommendations, future tasks and the rest of land lifecycle remain open; sign-in stays deferred.

## Partial plot sale entry — 2026-11-28
- [x] Plot area revisions accept Partial sale, require a smaller known remaining area, preserve prior measurements and sync through existing outbox. Farm area remains separately editable; this does not yet implement an atomic whole-holding sale.
- [x] Typecheck and focused API/sync test pass. Browser component preview: selected Partial sale, entered remaining area, saved, observed updated measured total and both history values.
- [ ] Full Expo Go reload, iPhone keyboard/scroll/date, offline restart/reconnect and server refresh required. Atomic farm/plot sale, split/merge, future task/recommendation exclusions remain open. Sign-in deferred.

- [ ] Aaron reports the radio option below Reduction has no visible label on iPhone. Expected label: Partial sale. Reproduce after full Expo Go close/reopen and Metro restart with cleared cache; browser preview displayed it, which does not establish the phone result. Do not mark this resolved until Aaron confirms.

- [x] Aaron confirmed the previously missing Partial sale label appeared after a full reload on iPhone (2026-11-28).

## Soil test date selector — 2026-11-28
- [x] Soil-test entry now uses the existing date picker, bounded by today. Typecheck passes. Browser preview: selected a past date, entered pH, saved and inspected the resulting record.
- [ ] Verify the native iOS date picker, keyboard and save flow in Expo Go. Remaining lab fields and accepted land lifecycle work are still open; sign-in remains deferred.

## Additional soil report values — 2026-11-28
- [x] Optional free-text report values and units are retained with soil-test records; old reports and drafts remain readable. Values remain user-entered, unverified and uninterpreted. pH remains required.
- [x] Typecheck and soil-report offline/sync integration test pass. Browser component preview: entered pH and phosphorus with units, saved, and observed the recorded value.
- [ ] Full Expo Go close/reopen, iPhone keyboard/scroll and offline restart/reconnect checks; structured lab fields remain open. No external credentials needed; sign-in remains deferred.

- [ ] Aaron reports the new soil report values field has an empty title on iPhone. Expected: Other report values (optional). Browser preview displayed the label; full Expo Go close/reopen and cache-cleared Metro reload requested. Await phone confirmation before marking resolved.

- [x] Aaron confirmed the soil report values field label is visible after reloading (2026-11-28).

## Date entry improvements — 2026-11-28
- [x] Farm and plot area, soil observations and water observations use the existing date selector with today as maximum. Typecheck passes.
- [x] Browser component preview: changed plot area date and cancelled; saved soil and water observations with chosen dates and inspected results. Farm area uses the same editor; native device behavior remains unverified.
- [ ] iPhone date picker, cancel/save, keyboard and offline restart checks remain pending. Accepted land lifecycle and other requirements remain open; sign-in deferred.

## Soil reports without pH — 2026-11-28
- [x] Soil test reports can omit pH when another report value is supplied; empty reports are rejected locally and by the API. Existing pH-only records remain valid. Typecheck and focused sync tests pass.
- [x] Browser preview: empty validation, entering another result without pH, saving and rendered record checked.
- [ ] iPhone full Expo Go reload, keyboard and offline/reconnect acceptance. Real laboratory results remain unverified and require user-provided data. Structured soil fields, land lifecycle and other accepted scope remain open; sign-in deferred.

## Land timeline validation — 2026-11-28
- [x] Inactivation rejects dates before the latest dated area revision and simultaneous area changes; API and local paths share validation. Typecheck, OpenAPI generation and focused inactivation sync tests pass.
- [x] Browser preview inspected and exercised successful inactivation. The new date-error presentation has not been exercised on a rendered device; iPhone full reload and error check remain pending.
- [ ] Labour rates/capacity, machinery costs and remaining land lifecycle requirements remain open; sign-in deferred.
