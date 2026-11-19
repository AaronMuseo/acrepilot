# AcrePilot delivery checklist

Updated 2026-11-20. Specification: [build-plan.md](build-plan.md). Detailed evidence: [progress.md](progress.md), [validation.md](validation.md). Checked means implemented within the stated scope; full P0/P1/P2 acceptance remains open.

## Implemented foundations and farm workflows

- [x] Workspace, Expo SDK 57 mobile app, Nest API, SQLite outbox, SQL migrations, shared validation and OpenAPI.
- [x] English/Kiswahili, bottom navigation, account-specific area units and persistent drafts.
- [x] Fixture test-code accounts, password/session foundation, rotating refresh tokens and account isolation.
- [x] Multiple farms and plots: create, rename and switch with offline persistence.
- [x] Farm and plot area revisions with dates, retained history and measured plot-total validation.
- [x] Plot soil observations: type/notes/history and explicit editable copying within a farm with source provenance.
- [x] Dated slope, drainage and road-access observations with unknown defaults and offline history.
- [x] Plot water observations: multiple sources, unknown/none states, overall reliability and shortage notes.
- [x] Shared water-storage resources with optional litre/m³ capacity, multi-plot links and offline add/edit.
- [x] Manual soil-test pH records with date and optional report reference.
- [x] Plot tenure records: owned/leased/unknown, native date selectors, optional lease dates, KES rates/basis/payment periods and historical area estimates.
- [x] Fixture crop guide and complete/reopen test task.
- [x] Automatic/manual sync, visible pending/success feedback, idempotent retries and explicit conflict recovery/audit.
- [x] Clear button/input/selection styles and reusable rendered-component UI preview.

## Remaining foundation and release gates (P0/P1, R01/R02/R15/R16)

- [ ] Real SMS/email verification, account linking/recovery, remaining sign-in work (deferred by Aaron).
- [ ] Secure admin shell and full foundation acceptance.
- [ ] Signed native builds, real-device SQLCipher/key persistence, affordable Android coverage and complete offline restart/performance checks.
- [ ] Production PostgreSQL/deployment, private HTTPS, backups and restore drill.
- [ ] Reviewed translations, accessibility/large-text/screen-reader checks, privacy/account deletion and release operations.
- [ ] Broad all-domain offline sync acceptance and downloadable guide lifecycle.

## Remaining farm model (P2, R03/R04)

- [ ] Map pins and map/provider integration.
- [x] Basic shared water sources/storage, irrigation methods/coverage and optional manual pumping-rate estimates. Irrigation resource links are implemented; usage/expense allocation remains pending.
- [x] Basic machinery access, labour teams/counts and infrastructure/access constraints with optional plot links.
- [ ] Machinery/labour rates, operating costs, productive capacity, planting budget and remaining condition/resource fields.
- [ ] Further lab values/methods/report support and copying of remaining condition types (soil copying is implemented).
- [ ] Atomic subdivision/split/merge, parent/child lineage and area snapshots.
- [ ] Sold/inactive land and partial sales, historical totals, visible task/planting handling.
- [ ] Lease reminders and harvest-beyond-lease acknowledgement (rates and payment periods are implemented).
- [ ] Comprehensive phone acceptance for farm/plot/observation/tenure flows.

## Product phases still ahead

- [ ] P3 (R05/R06): 20 reviewed crops (5 grains, 10 vegetables, 5 fruits), sourced varieties, comparisons/custom entries, admin publication/versioning/translations and offline packages.
- [ ] P4 (R07–R10): suitability, plantings/perennials/intercropping, readiness/tasks/reminders, seed/rotation/machinery tools.
- [ ] P5 (R08/R11): budgets, expenses/allocations, repeated harvests and sales, break-even and dashboard.
- [ ] P6 (R07/R12): weather adapter/cache, planting-window evidence, advisories and alerts.
- [ ] P7 (R13/R14): verified market/grade prices, broker offers, seasonal evidence, history/follows/alerts.
- [ ] P8 (R16): full device/security/privacy/accessibility/performance testing and store release.

## External dependencies

- [ ] Messaging credentials and verified channel ownership provider.
- [ ] Reviewed/cited agronomy catalogue and translation review.
- [ ] Map/weather provider terms, credentials where required, and coverage validation.
- [ ] Verified licensed/comparable market data and ingestion sources.
- [ ] Native signing/release access when budget and devices permit; free Expo Go remains the current route.

The specification's explicitly deferred features remain deferred; all R01–R16 requirements are retained. No production crop, weather, market or financial recommendation is supplied by the fixture preview.

- [x] 2026-10-19: Farm UI audit/cleanup; grouped details/history, clear context, misleading summaries removed; desktop rendered controls checked. See ui-audit.md.
- [ ] Cleanup iPhone reload/keyboard/scroll/VoiceOver check; all broader device and release gates remain open.

## UI refinement follow-up — 2026-10-21
- [x] Semantic light/dark tokens, reusable Button/Skeleton, readable navigation and shared form styles.
- [x] Browser-rendered interaction checks and 49 tests; see validation.md for evidence and limits.
- [ ] iPhone full reload, missing-control check, keyboard/native picker, VoiceOver and large text remain open.

## Shared water sources — 2026-10-21
- [x] Named farm supplies with explicit source type/reliability, multi-plot links, shortage notes and offline add/edit/conflict handling.
- [x] Aaron confirms Add farm/Edit farm name work on iPhone after reload.
- [ ] Phone source add/edit/keyboard/offline restart/reconnect check. Irrigation coverage/methods/pumping costs and remaining resource fields remain pending.

## Irrigation slice — 2026-10-21
- [x] Plot irrigation methods, explicit unknown/no-irrigation states, optional irrigated area, dated offline snapshots and preserved plot-area context.
- [x] 55 tests, typecheck, OpenAPI, Android/iOS exports and browser UI checks pass.
- [ ] iPhone irrigation/native picker/keyboard/offline restart and reconnect checks.
- [ ] Pumping costs, irrigation-to-resource links and remaining P2 features remain open.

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
