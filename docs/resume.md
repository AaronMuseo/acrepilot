# Resume reminder

Updated 2026-10-18.

## Phone checks first

Aaron identified missing **Add farm / Edit farm name** controls. These actions were moved above farm lists/details, forms moved beside them, preview notices compacted, and reauthentication scoped to More. Aaron replied “ok perfect” after the area-change handoff and then requested the plot slice. Detailed phone test steps are still tracked separately; do not infer unreported checks.

Aaron confirmed the previous save/label issue worked before requesting the Git push. Keep rendered UI checks mandatory; historical error root cause was not established. New soil-observation phone checks are pending.

## Current state

- Bottom navigation, bilingual settings, password/session foundation, multiple farms, switching and name edits are implemented locally.
- Farm-area revisions now save offline with dated correction/expansion/reduction history. The server preserves accepted history; conflict resolution appends a correction when keeping a different local area.
- Typecheck, 49 tests and Android/iOS exports pass. Physical-device checks remain open.
- Sign-in follow-up remains explicitly deferred; all accepted account requirements remain in scope.
- Named plot records, offline creation/renaming and per-farm selection are now implemented. Dated plot areas and measured-total validation are implemented. Subdivision/split/merge/sales/leases, resources/conditions/maps and other P2 work remain pending. Farm-area history remains independent of plot naming.
- P0 native encryption, native device performance and provider gates remain open. Expo Go remains the free development route.
- Changes are local; Aaron handles committing/pushing.

- Soil observations now save as independent self-reported snapshots with date, soil type and optional notes. Lab/water/resource fields remain pending. Current local preview address: 192.168.1.11.

- Plot water observations now retain dated self-reported multi-source/reliability/shortage history. Farm-wide resources and irrigation coverage remain pending.

- Manual dated soil-test pH records are implemented with retained history and unverified-report labelling; other lab fields/integrations remain pending.

- Plot tenure history now records owned/leased/unknown and optional lease dates. Full current overview is docs/checklist.md.

- Tenure now has native date selectors and optional exact KES lease rates/basis/period with retained area estimates. Native date-picker phone checks are pending; browser form interaction checks passed.

- Soil observations can now be explicitly copied from another plot in the same farm, reviewed/edited, and saved with source provenance. Phone copy-flow confirmation pending.

- Dated slope/drainage/road-access observations are implemented with unknown defaults and shared native date selection. Phone flow confirmation pending.

- Shared water-storage resources now support farm-specific add/edit, optional litre/m³ capacity and plot links. Phone workflow confirmation pending.

## 2026-10-19 cleanup
Aaron confirmed the previous storage feature worked, then requested an audit/cleanup. See ui-audit.md for findings. Farm now has visible actions and summary followed by expandable plot history/conditions, then storage. Detail sections preserve mounted drafts; phone keyboard/accessibility checks remain pending. Full Expo Go reload required after shared translation changes. No accepted feature or saved data removed.

## 2026-10-21 design refinement
Shared light/dark design tokens and Button/Skeleton components now drive the existing UI. System appearance enabled; native status-bar colors follow palette. Browser full-shell checks passed in English/Kiswahili at 320px/390px/desktop, including form validation, saving, cancellation, disclosure, task feedback and simulated loading/pending/error/empty states. Typecheck and 49 tests passed with loopback access; native exports pass. Full web export remains blocked by the existing SQLite WASM resolution issue.

Next phone check: fully reload Expo Go, confirm Add farm/Edit farm name, scroll/forms/keyboard, native date picker, light/dark and large text/VoiceOver. These remain unverified on iPhone. No new features before resolving any missing controls reported there. Sign-in remains deferred. Aaron handles commits/pushes.

## Shared sources continuation — 2026-10-21
Aaron confirmed Add farm/Edit farm name work after the phone reload. Shared water sources now support farm-wide add/edit, source type, reliability, multi-plot use links, notes and shortages. Existing observations/storage remain independent. 52 tests and typecheck pass; browser form checks passed with fake storage. Full API restart and clean Expo reload needed for the new shared record schema. Native source/offline/accessibility checks remain pending; sign-in remains deferred. Next P2 slice: irrigation methods/coverage, preserving unknowns and historical area context.

Current blocker: black screen/native render error involving pick after source slice. Clean Expo server restarted, capture session 63203; full phone restart/error stack requested. Cause unproven. Resolve before more features; do not reset saved data.

Connection follow-up: verified WiFi changed to 192.168.1.8. Corrected ignored .env.local API URL, restarted Expo advertising .8 and fixture API bound to .8 (previous API was loopback-only). QR regenerated. Render/pick issue still needs phone confirmation after connection restored.

## Phone recovery confirmed — 2026-10-21
Aaron reports “it works perfect” after scanning the new QR and reopening Expo Go. The app-loading/render blocker is cleared by this phone confirmation. Corrected LAN address: 192.168.1.8 (Expo 8081, fixture API 3000). A clean Metro restart preceded recovery; the exact cause of the earlier pick exception remains unproven. This confirms loading, not all source add/edit/offline/accessibility flows. Next slice remains irrigation methods/coverage; sign-in stays deferred.

## Irrigation slice — 2026-10-21
Irrigation methods/coverage now live under Farm > selected plot > Irrigation. Dated immutable records distinguish unknown/no irrigation/known methods, optional measured coverage and notes. Plot area when saved is retained; future revisions never rewrite the percentage. 55 tests/typecheck/OpenAPI and native exports pass; real-component browser checks with fake state passed, native phone check pending. API session 44963 and clean Metro session 69063 at verified 192.168.1.8. Fully close/reopen Expo Go; no live schema hot-refresh assumed safe. Next work: pumping costs and remaining P2 resources; sign-in deferred and all accepted requirements retained.

## Pumping estimates and area repair — 2026-11-11
- [x] Optional KES pumping-rate estimates per hour, session or month, retained with dated irrigation snapshots. Blank means unknown; zero means no charge. Original amount text and exact minor units are retained. No usage estimate or expense is posted.
- [x] Compatible with older records/drafts; validation rejects invalid precision, mismatched money values and costs on unknown/no-irrigation observations. Restart/lost-acknowledgement retry integration coverage added.
- [x] Repaired regressed farm-only area editor: plot routing, current theme styles and distinct farm-area component key (save/cancel previously could retain a stale form).
- [x] Browser component preview: rate validation, draft cancel/reopen, save/history; dark form at 390px; plot-area save and farm-area save/cancel. Native keyboard, date picker and device persistence are not established by these checks.
- [ ] iPhone full Expo Go close/reopen, pumping-rate save, offline restart and reconnect acceptance.
- [ ] Actual pumping usage, expense allocation, irrigation/resource links and remaining P2 requirements remain open. Sign-in remains deferred. No new credentials or verified external data are needed for this manual estimate.
Preview: exp://192.168.1.6:8081; fixture API http://192.168.1.6:3000. Full Expo Go reload required after shared contracts/translations changes. Aaron handles committing/pushing. Next small slice: irrigation-to-shared-resource links; preserve all R01–R16 requirements.

## Irrigation resource links — 2026-11-11
- [x] Optional explicit links to same-farm shared water sources/storage on known-method irrigation records. Empty/absent means not recorded; no automatic resource plot-link, volume, availability or safety inference.
- [x] Immutable record IDs preserve links through resource renaming. History explicitly shows current names; unavailable IDs remain visible. Older records/drafts remain compatible. Stale draft selections can be unchecked before saving.
- [x] Local/API validation rejects missing, wrong-kind, other-farm, other-owner and duplicate links. Restart/lost-acknowledgement retry and rename coverage included; typecheck and all 57 tests pass. OpenAPI and Android/iOS exports pass.
- [x] Browser component preview (fake repository): empty guidance, source/storage creation, select/deselect both links, Cancel/reopen, save and history checked at 390px. Evidence .local/irrigation-links-ui.png. This does not establish native keyboard or device persistence.
- [ ] Phone full Expo Go close/reopen, select source/storage in Farm → Irrigation, save/history, offline restart/reconnect acceptance.
Remaining P2 machinery/labour/infrastructure, land lifecycle and full usage/expense allocation remain open. Sign-in remains deferred; all accepted R01–R16 requirements retained. No external credentials or verified data needed for these self-reported links.
Preview restarted at exp://192.168.1.6:8081 with clean cache and fixture API at port 3000. Next candidate slice: basic farm machinery availability; consult full spec before implementation. Aaron handles commits/pushes.

## Basic machinery access — 2026-11-11
- [x] Farm-wide equipment add/edit: name, owned/hired/shared/unknown access, available/unavailable/seasonal/unknown availability, optional attachments, transport notes, general notes and explicit multi-plot links.
- [x] Durable drafts, offline outbox/retry and explicit conflict recovery. API enforces ownership, immutable farm and same-farm plot links; availability is self-reported, not a booking or suitability assessment.
- [x] Typecheck, 59 tests, OpenAPI and Android/iOS exports pass. Tests cover SQLite restart/lost acknowledgement, concurrent edits and conflict audit, invalid fields/plot links and cross-account/farm rejection.
- [x] Rendered browser component preview with fake repository: empty-name error, Shared/Seasonal choices, attachments and plot link, Cancel/reopen draft, save, edit availability to Available, save/close, dark-mode Cancel and 390px layout checked. Evidence .local/machinery-ui.png.
- [ ] Phone full Expo Go close/reopen; Farm → Machinery & equipment → Add equipment, edit/save, keyboard and offline restart/reconnect acceptance.
- [ ] Machinery hire/operating costs, labour/budget, infrastructure and other accepted P2 requirements remain open. Sign-in remains deferred; all R01–R16 preserved. No credentials or external data needed for these self-reported records.
Clean Expo and fixture API restarted at 192.168.1.6 (8081/3000). Full reload required for new shared record schema; do not infer physical-device acceptance from exports/browser checks. Next candidate: basic labour availability, with rates/budget and complete finance controls retained in scope. Aaron handles commits/pushes.

## Basic labour availability — 2026-11-14
- [x] Farm-wide named labour teams: explicit unknown/available/unavailable/seasonal availability, optional whole-number worker count, skills/tasks, notes and same-farm plot links. Blank count means unknown; zero means no workers. No work-rate or booking inferred.
- [x] Durable validated drafts, offline outbox/retry, immutable farm parent and explicit conflict recovery. Local/API validation rejects invalid counts, foreign plots/accounts and duplicate links.
- [x] Typecheck and 61 tests pass, including restart/lost acknowledgement, null versus zero count, concurrent edit conflict recovery and ownership validation. OpenAPI and Android/iOS exports pass.
- [x] Browser component preview at localhost:8095 (fake repository): empty-name and fractional-count errors, valid count, availability and plot choice, Cancel/reopen draft, save/close, edit/save and dark Cancel checked; light/dark 390px inspection. Evidence .local/labour-ui.png. Native keyboard/device storage not established by these checks.
- [ ] iPhone full close/reopen and Farm → Labour & teams → Add labour team, save/edit, keyboard and offline restart/reconnect acceptance.
- [ ] Labour rates, productive capacity/work-rate, planting budgets, machinery hire/operating costs, infrastructure and other accepted P2 requirements remain open. Sign-in remains deferred; all R01–R16 preserved. No credentials or external verified data needed for these self-reported records.
Current WiFi verified 192.168.1.5. Updated ignored .env.local, restarted API (3000) and clean Expo (8081), QR refreshed. Next candidate: basic farm infrastructure and access constraints. Aaron handles commits/pushes; untracked tmp/ retained.

## Basic infrastructure — 2026-11-20
- [x] Farm-wide facilities: electricity, greenhouse, fencing, general storage, other/unknown; named records, unknown/available/unavailable/limited availability, access constraints, notes and optional same-farm plot links. General storage is distinct from water tanks; no capacity, safety or suitability inferred.
- [x] Validated drafts, offline outbox/retry and explicit conflict recovery. API checks owner, immutable farm, valid fields and plot links.
- [x] Typecheck, 63 tests, regenerated OpenAPI and Android/iOS exports pass. Tests cover restart/lost acknowledgement, concurrent edits/conflict audit, access notes, invalid categories/lengths, wrong farm/account and duplicate links.
- [x] Browser component preview (fake repository) at localhost:8096: missing-name error, General storage/Limited/plot choices, access notes, Cancel/reopen draft, save/close, edit availability, dark Cancel and 390px layout inspected. Evidence .local/infrastructure-ui.jpg. This is not native-device acceptance.
- [ ] iPhone full Expo Go close/reopen, facility add/edit, keyboard/scroll and offline restart/reconnect acceptance.
- [ ] Maps, land split/merge/sale/inactive workflows, lease reminders, expanded lab/copy support, resource rates/costs/productive capacity and other P2 requirements remain open. Sign-in stays deferred; R01–R16 retained. No external credentials or verified data needed for this self-reported slice.
Current verified WiFi 192.168.1.5; clean Expo 8081 and fixture API 3000 restarted. Full phone reload required after shared contract changes. Next: review remaining P2 land lifecycle and lease-reminder dependencies before selecting a slice. Aaron handles commits/pushes; tmp/ retained.

## In-app lease reminders — 2026-11-20
- [x] Home lists lease end dates within 30 days (inclusive), today and past dates across all farms/plots. It also surfaces unknown end dates and ambiguous same-day tenure records for review. Uses latest effective-date records, ignores future observations and superseded leases; newer owned/unknown tenure suppresses stale lease reminders.
- [x] Open plot action selects its farm/plot before navigating to Farm; user opens Land tenure there. No automatic land status/task changes. Kenya calendar day refreshes on foreground and once per minute while mounted. No scheduled notifications, no dismiss state and no inference of legally current tenure.
- [x] Typecheck and 65 tests pass; Android/iOS exports pass. Date tests cover 30/31-day boundary, expiry/today, leap day, unknown end, supersession, future records and ambiguous same-day observations.
- [x] Browser component preview (fake repository): empty Home, saved upcoming lease, Home reminder, navigation from another selected plot back to reminder plot, light/dark phone-width layout inspected. Evidence .local/lease-reminders-ui.jpg. Native foreground/keyboard/device persistence checks remain pending.
- [ ] Phone full reload, Home reminders and correct plot navigation; foreground across date change.
- [ ] Scheduled phone notifications/preferences and harvest-beyond-lease acknowledgement remain pending; full lease-reminder requirement is not marked complete. Land split/merge/sale/inactive, maps, remaining fields/costs and P3–P8 remain open. Sign-in deferred and R01–R16 preserved. No credentials/verified external data needed for this derived in-app list.
Clean Expo restarted at 192.168.1.5:8081; API remains on port 3000. Full Expo Go close/reopen required. Next: land lifecycle design/implementation or remaining condition-copy workflows; do not claim P2 complete. Aaron handles commits/pushes.

## Plot inactivation in progress — 2026-11-28
- Dated inactivation work is uncommitted. Rendered UI and iPhone checks remain outstanding; the local browser preview was unreachable. Finish lifecycle integration and verify legacy plot sync. Expo and fixture startup were attempted; check server availability and LAN address before supplying a QR. See progress.md.

SDK 58 upgrade installed (Expo 58.1.0); typecheck and iOS export pass. Full Expo Go restart and device check required. Previous inactivation UI remains unverified. Start fixture API and Metro separately, check current LAN address.

Aaron reported the plot inactivation phone flow works. Focused legacy sync and server reactivation checks pass. Next: exclude inactive plots from lease reminders, inspect Home UI and exercise its controls; offline device sync remains pending.

Inactive plot lease reminders now disappear on Home; browser preview exercised the active reminder, Open plot, inactivation and empty state. Typecheck and focused reminder tests pass. Full Expo Go reload and iPhone/offline sync checks remain pending.

Partial plot sale reason implemented with remaining plot area/history and offline sync; farm area must be updated separately. Browser preview and focused sync test pass. Full Expo Go reload and iPhone checks remain pending. Complete atomic holding sale and other land lifecycle requirements later.

Blocking phone UI issue: Aaron reports the radio option under Reduction has no label in plot area editor. Expected: Partial sale. Browser preview displayed it. Require full Expo Go close/reopen and Metro cache clear; investigate further if still missing. Do not mark resolved without phone confirmation.

Aaron confirmed the Partial sale label is visible after reloading. Soil test entry now uses the date picker; browser preview save and typecheck pass. iPhone date picker and save check pending. All accepted requirements remain in scope; sign-in deferred.

Soil reports now accept optional additional values with units. Typecheck, existing offline/sync test with values and browser preview save pass. Full Expo Go reload and iPhone keyboard/scroll/offline check remain pending; pH remains required.

Unresolved phone UI: soil report values field title is empty according to Aaron. Expected Other report values (optional). Check after complete Expo Go close/reopen and Metro cache clear; browser preview displayed it. Do not assume resolved without iPhone confirmation.

Aaron confirmed soil report field label visible. Farm/plot area and soil/water observation forms now use the date selector. Browser preview checked plot date/cancel and soil/water date/save; typecheck passes. iPhone native picker and offline checks pending.

Soil reports now permit missing pH if another reported result is present. Empty-report validation, sync test, typecheck and browser preview pass. iPhone full reload and offline verification pending; real lab values require user-provided reports.

Inactivation now rejects dates before the latest area change and combined area/status edits. Typecheck, OpenAPI and focused sync tests pass; browser preview checked successful inactivation. Error UI and iPhone full reload need verification. Labour rates and capacity remain next.
