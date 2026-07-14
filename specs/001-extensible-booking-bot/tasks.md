# Tasks: Extensible Doctor Appointment Booking Bot

**Input**: Frozen design workspace from `/specs/001-extensible-booking-bot/`

**Prerequisites**: `spec.md`, `plan.md`, `data-model.md`, `research.md`, `quickstart.md`, and all markdown contracts in `contracts/`

**Organization**: Tasks are grouped by the requested implementation phases. Each checkbox includes a trace marker to the relevant FR, APR, data model, or contract invariant.

**Traceability Key**:

- `DB Contract`: `contracts/database-invariants.md`
- `API Contract`: `contracts/api.md`
- `Messaging Contract`: `contracts/messaging-provider.md`
- `Realtime Contract`: `contracts/realtime-events.md`
- `Data Model`: `data-model.md`

## Phase 1: Monorepo Scaffolding & Shared Packages

**Purpose**: Establish `packages/shared`, `packages/db`, schema migrations, and seed data needed by all later phases.

- [x] T001 Create root workspace manifest with pnpm package filters for `apps/*` and `packages/*` in `pnpm-workspace.yaml` (Trace: plan Project Structure)
- [x] T002 Create root package scripts for `dev`, `test`, `typecheck`, `lint`, `db:migrate:test`, and `db:seed:test` in `package.json` (Trace: quickstart Setup)
- [x] T003 [P] Configure strict shared TypeScript compiler options in `tsconfig.base.json` (Trace: constitution Strict TypeScript, APR-001)
- [x] T004 [P] Configure shared lint and formatting rules that reject implicit `any` and unsafe boundary casts in `eslint.config.js` (Trace: constitution Strict TypeScript)
- [x] T005 [P] Create package scaffold for shared schemas and IDs in `packages/shared/package.json` (Trace: plan Source Code)
- [x] T006 [P] Create shared TypeScript entrypoint exports in `packages/shared/src/index.ts` (Trace: plan Source Code)
- [x] T007 [P] Define branded ID primitives for clinic, doctor, patient, channel, slot, hold, booking, delay, standby, notification, and audit records in `packages/shared/src/ids.ts` (Trace: Data Model all entities)
- [x] T008 [P] Define result and domain error primitives for validation, conflict, expiry, authorization, and delivery failures in `packages/shared/src/result.ts` (Trace: FR-005, FR-007, FR-027)
- [x] T009 [P] Define shared enum schemas for channel type, appointment status, slot status, hold status, verification status, delay status, standby status, notification status, and actor type in `packages/shared/src/status.ts` (Trace: Data Model state transitions)
- [x] T010 [P] Define shared runtime validation helpers for `unknown` boundary payloads in `packages/shared/src/validation.ts` (Trace: constitution boundary validation, API Contract)
- [x] T011 [P] Add shared schema tests for IDs, statuses, and validation helpers in `packages/shared/tests/shared-schemas.test.ts` (Trace: constitution Verifiable Delivery)
- [x] T012 Create database package scaffold in `packages/db/package.json` (Trace: plan Storage)
- [x] T013 Create Supabase config and migration folder conventions in `supabase/config.toml` (Trace: quickstart Prerequisites)
- [x] T014 Create initial database extension and utility migration in `supabase/migrations/0001_extensions_and_utils.sql` (Trace: DB Contract)
- [ ] T015 Create clinic, doctor, admin user, and authorization tables in `supabase/migrations/0002_clinic_doctor_admins.sql` (Trace: FR-010, FR-021, FR-022, Data Model Clinic/Doctor/Admin)
- [ ] T016 Create patient and patient channel tables with unique `(clinic_id, verified_phone_number)` and `(clinic_id, channel_type, channel_subject)` constraints in `supabase/migrations/0003_patients_channels.sql` (Trace: FR-024, FR-025, DB Contract Patient Identity)
- [ ] T017 Create identity verification records with staff-review states in `supabase/migrations/0004_identity_verification.sql` (Trace: FR-004, FR-005, Data Model Identity Verification Record)
- [ ] T018 Create appointment slot table with UTC instants and clinic-local date/time columns in `supabase/migrations/0005_appointment_slots.sql` (Trace: APR-007, DB Contract Timezone)
- [ ] T019 Create temporary slot hold table with `expires_at = created_at + interval '5 minutes'` database default/check logic in `supabase/migrations/0006_temporary_slot_holds.sql` (Trace: FR-026, DB Contract Temporary Slot Holds)
- [ ] T020 Create appointment booking table with confirmed doctor/time uniqueness constraints in `supabase/migrations/0007_appointment_bookings.sql` (Trace: FR-007, APR-004, DB Contract Booking Uniqueness)
- [ ] T021 Create cascade delay event and delay exception tables in `supabase/migrations/0008_cascade_delay.sql` (Trace: FR-013, FR-014, FR-015, Data Model Cascade Delay Event)
- [ ] T022 Create standby queue entry and standby offer tables in `supabase/migrations/0009_standby_queue.sql` (Trace: FR-017, FR-018, FR-019, Data Model Standby Queue Entry)
- [ ] T023 Create notification and delivery receipt tables in `supabase/migrations/0010_notifications.sql` (Trace: FR-003, FR-009, Data Model Notification)
- [ ] T024 Create append-only audit event table scoped to clinic in `supabase/migrations/0011_audit_events.sql` (Trace: FR-020, DB Contract Audit)
- [ ] T025 Create Realtime publication configuration for slots, bookings, verification, delays, standby, notifications, and audit summaries in `supabase/migrations/0012_realtime_publications.sql` (Trace: FR-012, Realtime Contract Required Event Types)
- [ ] T026 Create row-level security policies for clinic scoping and admin authorization in `supabase/migrations/0013_rls_policies.sql` (Trace: FR-021, FR-022, Data Model Admin User)
- [ ] T027 Create database RPC skeleton for transactional hold creation in `supabase/migrations/0014_rpc_create_slot_hold.sql` (Trace: FR-026, DB Contract Temporary Slot Holds)
- [ ] T028 Create database RPC skeleton for transactional booking confirmation in `supabase/migrations/0015_rpc_confirm_booking.sql` (Trace: FR-007, APR-004, DB Contract Booking Uniqueness)
- [ ] T029 Create deterministic Asia/Kabul seed data for clinics, doctors, schedules, slots, patients, admins, delay, and standby scenarios in `supabase/seed/001_extensible_booking_bot.sql` (Trace: quickstart Prerequisites, APR-008)
- [ ] T030 Add database migration and seed smoke tests in `packages/db/tests/migrations-and-seed.test.ts` (Trace: quickstart Setup, DB Contract)

**Checkpoint**: Shared workspace, database schema, invariants, and seed data are ready.

---

## Phase 2: Core Domain Logic

**Purpose**: Implement `packages/core` with timezone-locked slot generation, 5-minute hold rules, booking correctness, identity merging, notifications, delay, standby, and audit behavior.

- [ ] T031 Create core package scaffold in `packages/core/package.json` (Trace: plan Source Code)
- [ ] T032 Create core public exports in `packages/core/src/index.ts` (Trace: APR-001)
- [ ] T033 [P] Define clinic, doctor, patient, patient channel, slot, hold, booking, verification, delay, standby, notification, and audit domain types in `packages/core/src/domain/entities.ts` (Trace: Data Model all entities)
- [ ] T034 [P] Define core port interfaces for persistence, transactions, realtime publication, clock, authorization, and messaging in `packages/core/src/ports/index.ts` (Trace: APR-001, Messaging Contract)
- [ ] T035 [P] Implement clinic timezone value object locked to explicit IANA timezone handling in `packages/core/src/scheduling/clinic-timezone.ts` (Trace: APR-007, DB Contract Timezone)
- [ ] T036 [P] Add Asia/Kabul boundary tests for opening time, closing time, local day changes, and Worker-default-timezone independence in `packages/core/tests/scheduling/clinic-timezone.test.ts` (Trace: APR-008, DB Contract Timezone)
- [ ] T037 Implement slot generation from clinic operating hours, doctor schedule rules, breaks, visit type, and timezone in `packages/core/src/scheduling/slot-generation.ts` (Trace: FR-006, APR-007)
- [ ] T038 Add slot generation tests for blocked periods, doctor breaks, and Asia/Kabul local slots in `packages/core/tests/scheduling/slot-generation.test.ts` (Trace: FR-006, APR-008)
- [ ] T039 Implement slot eligibility filtering by clinic, doctor, specialty, visit type, date, verification state, and clinic rules in `packages/core/src/booking/slot-eligibility.ts` (Trace: FR-006)
- [ ] T040 Add slot eligibility tests for unavailable slots, unverified patients, clinic scope, and no-slot alternatives in `packages/core/tests/booking/slot-eligibility.test.ts` (Trace: FR-006, FR-022)
- [ ] T041 Implement temporary hold domain service with exactly 5-minute expiry calculations delegated to database time in `packages/core/src/booking/temporary-hold-service.ts` (Trace: FR-026, DB Contract Temporary Slot Holds)
- [ ] T042 Add temporary hold tests for active, confirmed, expired, and released transitions in `packages/core/tests/booking/temporary-hold-service.test.ts` (Trace: FR-026, FR-027, Data Model Temporary Slot Hold)
- [ ] T043 Implement booking confirmation service that validates active hold, patient verification, clinic scope, slot eligibility, and audit creation in `packages/core/src/booking/booking-confirmation-service.ts` (Trace: FR-007, FR-008, DB Contract Booking Uniqueness)
- [ ] T044 Add concurrent booking conflict tests with one-success outcome in `packages/core/tests/booking/booking-confirmation-service.test.ts` (Trace: FR-007, APR-004)
- [ ] T045 Implement expired hold recovery flow that returns current availability instructions to patients in `packages/core/src/booking/expired-hold-flow.ts` (Trace: FR-027, quickstart Scenario 4)
- [ ] T046 Implement patient identity verification workflow with staff-review routing for failed, ambiguous, expired, or high-risk attempts in `packages/core/src/identity/identity-verification-service.ts` (Trace: FR-004, FR-005)
- [ ] T047 Add identity verification tests for passed, failed, expired, and staff-review states in `packages/core/tests/identity/identity-verification-service.test.ts` (Trace: FR-004, FR-005)
- [ ] T048 Implement verified-phone patient merge service for cross-channel activity in `packages/core/src/identity/patient-merge-service.ts` (Trace: FR-024, FR-025, DB Contract Patient Identity)
- [ ] T049 Add patient merge tests for WhatsApp and Telegram channels sharing one verified phone number in `packages/core/tests/identity/patient-merge-service.test.ts` (Trace: FR-024, FR-025)
- [ ] T050 Implement notification planning service for booking, failure, expiry, change, cancellation, delay, standby, and staff-review messages in `packages/core/src/notifications/notification-planner.ts` (Trace: FR-009, Data Model Notification)
- [ ] T051 Add notification planner tests for privacy-conscious patient wording categories in `packages/core/tests/notifications/notification-planner.test.ts` (Trace: FR-009, PRODUCT.md)
- [ ] T052 Implement audit event builder for lifecycle, identity, delay, standby, admin, patient confirmation, and delivery events in `packages/core/src/audit/audit-event-builder.ts` (Trace: FR-020, DB Contract Audit)
- [ ] T053 Add audit event tests for clinic scoping and append-only metadata in `packages/core/tests/audit/audit-event-builder.test.ts` (Trace: FR-020, FR-022)
- [ ] T054 Implement Cascade Delay computation preserving appointment order and detecting blocked time, closing time, break, and patient-constraint exceptions in `packages/core/src/scheduling/cascade-delay-service.ts` (Trace: FR-013, FR-014, FR-015, APR-007)
- [ ] T055 Add Cascade Delay tests for 20-minute Asia/Kabul shifts and unresolved exceptions in `packages/core/tests/scheduling/cascade-delay-service.test.ts` (Trace: FR-013, FR-014, FR-015, APR-008)
- [ ] T056 Implement Standby Queue ranking by queue order, doctor compatibility, appointment type, urgency, and responsiveness in `packages/core/src/scheduling/standby-queue-service.ts` (Trace: FR-017, FR-018)
- [ ] T057 Add Standby Queue tests for offer ordering, expiry, acceptance, and missed appointment closure in `packages/core/tests/scheduling/standby-queue-service.test.ts` (Trace: FR-017, FR-018, FR-019)
- [ ] T058 Implement Realtime event envelope builder for calendar and operations events in `packages/core/src/realtime/realtime-event-builder.ts` (Trace: FR-012, Realtime Contract Event Envelope)
- [ ] T059 Add Realtime event builder tests for all required event types in `packages/core/tests/realtime/realtime-event-builder.test.ts` (Trace: Realtime Contract Required Event Types)
- [ ] T060 Add core package integration test covering booking, audit, notification planning, and Realtime event emission in `packages/core/tests/integration/patient-booking-flow.test.ts` (Trace: US1 Independent Test, FR-001, FR-008, FR-012)

**Checkpoint**: Channel-neutral booking, identity, scheduling, delay, standby, notification, audit, and Realtime logic are independently testable.

---

## Phase 3: Messaging Abstraction & Adapters

**Purpose**: Implement `packages/messaging` around `IMessagingProvider`, WhatsApp normalization, Telegram contact sharing, and future-channel conformance.

- [ ] T061 Create messaging package scaffold in `packages/messaging/package.json` (Trace: plan Source Code)
- [ ] T062 Create messaging public exports in `packages/messaging/src/index.ts` (Trace: APR-001)
- [ ] T063 Define `IMessagingProvider`, `ChannelCapability`, `InboundPatientMessage`, `PatientContactGrant`, `ContactShareRequest`, `OutboundNotification`, `OutboundDeliveryResult`, and `DeliveryReceipt` in `packages/messaging/src/provider-contract.ts` (Trace: Messaging Contract Interface Shape)
- [ ] T064 [P] Add provider contract conformance test harness in `packages/messaging/tests/provider-conformance.ts` (Trace: Messaging Contract Conformance Tests)
- [ ] T065 [P] Add normalized payload fixtures for WhatsApp messages, contacts, delivery receipts, duplicates, and out-of-order events in `packages/messaging/tests/fixtures/whatsapp.ts` (Trace: FR-001, Messaging Contract)
- [ ] T066 [P] Add normalized payload fixtures for Telegram messages, contact shares, callback responses, duplicates, and out-of-order events in `packages/messaging/tests/fixtures/telegram.ts` (Trace: FR-023, Messaging Contract)
- [ ] T067 Implement WhatsApp payload schema validation in `packages/messaging/src/whatsapp/whatsapp-schemas.ts` (Trace: Messaging Contract Required Behavior)
- [ ] T068 Implement `WhatsAppMessagingProvider.parseInbound` normalization in `packages/messaging/src/whatsapp/whatsapp-provider.ts` (Trace: FR-001, FR-003, Messaging Contract)
- [ ] T069 Implement WhatsApp outbound notification delivery mapping with provider correlation IDs in `packages/messaging/src/whatsapp/whatsapp-notifications.ts` (Trace: FR-009, Messaging Contract)
- [ ] T070 Add WhatsApp conformance tests in `packages/messaging/tests/whatsapp/whatsapp-provider.test.ts` (Trace: Messaging Contract Conformance Tests)
- [ ] T071 Implement Telegram update schema validation in `packages/messaging/src/telegram/telegram-schemas.ts` (Trace: Messaging Contract Required Behavior)
- [ ] T072 Implement Telegram contact-sharing request wrapper in `packages/messaging/src/telegram/telegram-contact-share.ts` (Trace: FR-023, Messaging Contract)
- [ ] T073 Implement `TelegramMessagingProvider.parseInbound` with contact grant extraction in `packages/messaging/src/telegram/telegram-provider.ts` (Trace: FR-001, FR-023, FR-024)
- [ ] T074 Implement Telegram capability blocking for slot display and booking confirmation until contact grant exists in `packages/messaging/src/telegram/telegram-capabilities.ts` (Trace: FR-023, Messaging Contract Required Behavior)
- [ ] T075 Implement Telegram outbound notification delivery mapping with provider correlation IDs in `packages/messaging/src/telegram/telegram-notifications.ts` (Trace: FR-009, Messaging Contract)
- [ ] T076 Add Telegram conformance tests for contact requirement and blocked slot display before contact grant in `packages/messaging/tests/telegram/telegram-provider.test.ts` (Trace: FR-023, quickstart Scenario 2)
- [ ] T077 Implement `TestMessagingProvider` for future-channel validation in `packages/messaging/src/test-provider/test-messaging-provider.ts` (Trace: FR-002, Messaging Contract)
- [ ] T078 Add future-channel conformance tests against `TestMessagingProvider` in `packages/messaging/tests/test-provider/test-messaging-provider.test.ts` (Trace: FR-002, SC-009)
- [ ] T079 Add duplicate and out-of-order message idempotency metadata tests in `packages/messaging/tests/provider-idempotency.test.ts` (Trace: Edge Case delayed/duplicated/out-of-order messages, Messaging Contract)
- [ ] T080 Add privacy-safe adapter error text tests in `packages/messaging/tests/provider-privacy-errors.test.ts` (Trace: FR-005, FR-021, Messaging Contract)
- [ ] T081 Implement message-to-core command mapper that never exposes raw platform payloads to core services in `packages/messaging/src/normalized-command-mapper.ts` (Trace: APR-001, APR-002, Messaging Contract)
- [ ] T082 Add adapter isolation architecture test that fails if WhatsApp or Telegram modules are imported by `packages/core` in `packages/messaging/tests/adapter-boundary.test.ts` (Trace: constitution Adapter-Based Architecture Boundaries, APR-001)

**Checkpoint**: WhatsApp, Telegram, and future test-provider adapters satisfy the same channel-neutral provider contract.

---

## Phase 4: Edge Edge Engine HTTP Layer

**Purpose**: Implement `apps/api` Hono Worker, webhook signature parsing, route validation, Supabase adapters, and `ctx.waitUntil` orchestration.

- [ ] T083 Create Hono Worker app scaffold in `apps/api/package.json` (Trace: plan Target Platform)
- [ ] T084 Create Worker config with compatibility date, `nodejs_compat`, observability, and non-secret environment placeholders in `apps/api/wrangler.jsonc` (Trace: Edge Performance Targets, workers best practices)
- [ ] T085 Create Hono app bootstrap and typed Worker export in `apps/api/src/workers/index.ts` (Trace: API Contract)
- [ ] T086 Create generated Worker environment type import boundary in `apps/api/src/workers/env.ts` (Trace: plan TypeScript Strictness)
- [ ] T087 Implement structured JSON error response middleware in `apps/api/src/routes/middleware/error-handler.ts` (Trace: API Contract structured 4xx)
- [ ] T088 Implement request logging and correlation ID middleware without module-level request state in `apps/api/src/routes/middleware/request-context.ts` (Trace: Edge Performance Targets)
- [ ] T089 Implement Supabase client adapter for Worker runtime in `apps/api/src/adapters/supabase-client.ts` (Trace: plan Storage)
- [ ] T090 Implement persistence adapter translating core ports to Supabase RPC/table operations in `apps/api/src/adapters/supabase-persistence-adapter.ts` (Trace: DB Contract)
- [ ] T091 Implement Realtime publication adapter for committed event envelopes in `apps/api/src/adapters/supabase-realtime-adapter.ts` (Trace: Realtime Contract)
- [ ] T092 Implement WhatsApp webhook signature verification middleware in `apps/api/src/routes/webhooks/whatsapp-signature.ts` (Trace: API Contract `POST /webhooks/whatsapp`)
- [ ] T093 Implement Telegram webhook secret validation middleware in `apps/api/src/routes/webhooks/telegram-secret.ts` (Trace: API Contract `POST /webhooks/telegram`)
- [ ] T094 Implement request body size and content-type validation for webhook routes in `apps/api/src/routes/webhooks/webhook-validation.ts` (Trace: API Contract boundary validation, Edge Performance Targets)
- [ ] T095 Implement `POST /webhooks/whatsapp` Hono route that validates signature, parses through `WhatsAppMessagingProvider`, executes normalized booking flow, persists audit, and returns `{ accepted: true }` in `apps/api/src/routes/webhooks/whatsapp.ts` (Trace: FR-001, API Contract)
- [ ] T096 Implement `POST /webhooks/telegram` Hono route that validates secret, parses through `TelegramMessagingProvider`, enforces contact sharing before slot display, and returns `{ accepted: true }` in `apps/api/src/routes/webhooks/telegram.ts` (Trace: FR-001, FR-023, API Contract)
- [ ] T097 Implement `ctx.waitUntil` orchestration for noncritical notification delivery, audit follow-up, and Realtime publication in `apps/api/src/workers/wait-until-orchestrator.ts` (Trace: Edge Performance Targets, research Hono Workers)
- [ ] T098 Add webhook route tests for accepted WhatsApp and Telegram payloads in `apps/api/tests/webhooks/webhooks.test.ts` (Trace: API Contract Webhooks)
- [ ] T099 Add webhook validation tests for invalid signature, invalid Telegram secret, malformed payload, and oversized payload in `apps/api/tests/webhooks/webhook-validation.test.ts` (Trace: API Contract structured 4xx)
- [ ] T100 Implement admin authorization middleware scoped by clinic and role in `apps/api/src/routes/middleware/admin-auth.ts` (Trace: FR-021, FR-022)
- [ ] T101 Implement `GET /admin/calendar` route with filters and Realtime subscription metadata in `apps/api/src/routes/admin/calendar.ts` (Trace: FR-010, FR-012, API Contract)
- [ ] T102 Implement `POST /admin/slots/:slotId/status` route with slot update, audit, Realtime event, and affected patient notification trigger in `apps/api/src/routes/admin/slot-status.ts` (Trace: FR-011, API Contract)
- [ ] T103 Implement `POST /admin/delays/cascade` route using core Cascade Delay service and notification planner in `apps/api/src/routes/admin/cascade-delay.ts` (Trace: FR-013, FR-014, FR-015, FR-016, API Contract)
- [ ] T104 Implement `POST /admin/standby/:bookingId` route using core Standby Queue service and notification planner in `apps/api/src/routes/admin/standby.ts` (Trace: FR-017, FR-018, FR-019, API Contract)
- [ ] T105 Add admin route tests for calendar filtering, slot status update, Cascade Delay, and standby placement in `apps/api/tests/admin/admin-routes.test.ts` (Trace: FR-010, FR-011, FR-013, FR-017)
- [ ] T106 Add API integration test for concurrent booking confirmation through webhook and admin actions in `apps/api/tests/integration/concurrent-booking.test.ts` (Trace: APR-004, quickstart Scenario 3)
- [ ] T107 Add API performance smoke test for 500 patient conversations and waitUntil-safe notification fanout in `apps/api/tests/performance/patient-conversation-load.test.ts` (Trace: APR-005, APR-006)

**Checkpoint**: Worker routes validate external input, preserve adapter boundaries, and orchestrate transactional booking with edge-safe follow-up work.

---

## Phase 5: Admin Live Dashboard UI

**Purpose**: Implement `apps/admin` Astro frontend, Supabase Realtime streams, visual exception markers, and PRODUCT.md UI constraints.

- [ ] T108 Create Astro admin app scaffold in `apps/admin/package.json` (Trace: plan Source Code)
- [ ] T109 Configure Astro strict TypeScript project settings in `apps/admin/tsconfig.json` (Trace: plan TypeScript Strictness)
- [ ] T110 Create admin environment schema for API URL, Supabase URL, and public anon key in `apps/admin/src/env.ts` (Trace: plan Target Platform)
- [ ] T111 Define PRODUCT.md-derived design tokens for calm clinical color, type, spacing, focus, contrast, and status treatment in `apps/admin/src/styles/tokens.css` (Trace: PRODUCT.md Design Principles)
- [ ] T112 Implement global layout with accessible navigation and clinic scope shell in `apps/admin/src/layouts/AdminLayout.astro` (Trace: FR-010, FR-021)
- [ ] T113 Implement admin API client for `GET /admin/calendar` and mutation routes in `apps/admin/src/services/admin-api.ts` (Trace: API Contract Admin API)
- [ ] T114 Define calendar view models for slots, bookings, verification, channel, delay, standby, notification, and Realtime state in `apps/admin/src/realtime/calendar-models.ts` (Trace: Realtime Contract Event Envelope)
- [ ] T115 Implement Supabase Realtime calendar channel subscription for `clinic:{clinicId}:calendar` in `apps/admin/src/realtime/calendar-stream.ts` (Trace: FR-012, Realtime Contract Channels)
- [ ] T116 Implement Supabase Realtime operations channel subscription for `clinic:{clinicId}:operations` in `apps/admin/src/realtime/operations-stream.ts` (Trace: Realtime Contract Channels)
- [ ] T117 Implement reconnect reconciliation that refetches `GET /admin/calendar` after reconnect, missed sequence, or degraded Realtime state in `apps/admin/src/realtime/reconnect-reconciliation.ts` (Trace: Realtime Contract Delivery Expectations)
- [ ] T118 Implement degraded live connectivity indicator in `apps/admin/src/components/RealtimeStatus.astro` (Trace: Edge Case admin calendar loses live connectivity, Realtime Contract)
- [ ] T119 Implement calendar filters for doctor, date, appointment status, verification status, channel, delay status, and standby status in `apps/admin/src/components/CalendarFilters.astro` (Trace: FR-010, API Contract `GET /admin/calendar`)
- [ ] T120 Implement live calendar grid with clinic-local Asia/Kabul time labels in `apps/admin/src/components/CalendarGrid.astro` (Trace: APR-007, FR-010)
- [ ] T121 Implement non-color-only markers for verification, channel, delay, standby, conflict, and exception states in `apps/admin/src/components/OperationalMarkers.astro` (Trace: PRODUCT.md Accessibility, FR-010)
- [ ] T122 Implement appointment detail panel with booking, verification, channel, delay, standby, notification, and audit summary in `apps/admin/src/components/AppointmentDetailPanel.astro` (Trace: FR-020, SC-007)
- [ ] T123 Implement slot availability/status change control wired to `POST /admin/slots/:slotId/status` in `apps/admin/src/components/SlotStatusControl.astro` (Trace: FR-011, API Contract)
- [ ] T124 Implement Cascade Delay form with doctor, duration, start appointment/time, and handling rules in `apps/admin/src/components/CascadeDelayForm.astro` (Trace: FR-013, API Contract)
- [ ] T125 Implement Cascade Delay exception list with unresolved conflict markers in `apps/admin/src/components/DelayExceptionList.astro` (Trace: FR-015, FR-016, PRODUCT.md)
- [ ] T126 Implement Standby Queue panel with ranked entries, active offers, response windows, and placement outcomes in `apps/admin/src/components/StandbyQueuePanel.astro` (Trace: FR-017, FR-018, FR-019)
- [ ] T127 Implement admin calendar page composing filters, grid, detail panel, delay controls, standby panel, and Realtime status in `apps/admin/src/pages/calendar.astro` (Trace: FR-010, FR-012)
- [ ] T128 Add Playwright test for live booking update appearing within 5 seconds in `apps/admin/tests/calendar-live-update.spec.ts` (Trace: APR-003, quickstart Scenario 5)
- [ ] T129 Add Playwright test for degraded Realtime state and refetch reconciliation in `apps/admin/tests/realtime-degraded.spec.ts` (Trace: Realtime Contract Delivery Expectations)
- [ ] T130 Add Playwright accessibility test for keyboard navigation, focus states, contrast, and non-color-only status markers in `apps/admin/tests/accessibility.spec.ts` (Trace: PRODUCT.md Accessibility)
- [ ] T131 Add Playwright test for Cascade Delay visual exception handling in `apps/admin/tests/cascade-delay-exceptions.spec.ts` (Trace: FR-015, quickstart Scenario 6)
- [ ] T132 Add Playwright test for Standby Queue ranking and offer expiry visibility in `apps/admin/tests/standby-queue.spec.ts` (Trace: FR-018, FR-019, quickstart Scenario 7)

**Checkpoint**: Admin dashboard displays live operational truth, handles Realtime degradation, and exposes booking, delay, standby, and exception controls with accessible clinical UI.

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1 has no dependencies and must complete before domain, adapter, API, or UI implementation.
- Phase 2 depends on Phase 1 database/shared foundations.
- Phase 3 depends on shared types from Phase 1 and core ports from Phase 2.
- Phase 4 depends on Phase 1 database contracts, Phase 2 core services, and Phase 3 messaging adapters.
- Phase 5 depends on Phase 4 Admin API contracts and Realtime event shape, but UI component scaffolding can begin after Phase 1.

### Story Trace Coverage

- US1 Patient booking is covered by T016-T020, T027-T030, T037-T050, T060, T063-T080, T095-T099, T106, and T128.
- US2 Admin live calendar is covered by T015, T025-T026, T058-T059, T091, T100-T105, and T108-T130.
- US3 Cascade Delay is covered by T021, T054-T055, T103, T124-T125, and T131.
- US4 Standby Queue is covered by T022, T056-T057, T104, T126, and T132.
- US5 Future channels are covered by T063-T064, T077-T082, and adapter-boundary validations across T034, T061-T082.

### Parallel Opportunities

- T003-T011 can run in parallel after T001-T002 because they touch separate shared configuration and package files.
- T015-T024 can be drafted in parallel by table area, then reconciled through T030 migration smoke tests.
- T036, T038, T040, T042, T044, T047, T049, T051, T053, T055, T057, and T059 can be created in parallel with their matching domain implementation files.
- T065-T066 can run in parallel before adapter implementations; T070, T076, T078, T079, and T080 can run in parallel once T063-T064 exist.
- T092-T094, T100, and T113-T117 can run in parallel once route and environment scaffolds exist.
- T119-T126 can run in parallel after T111-T118 establish tokens, models, and Realtime streams.

## Implementation Strategy

### MVP First

1. Complete Phase 1 shared packages and database foundations.
2. Complete the Phase 2 tasks needed for patient booking: T031-T053 and T060.
3. Complete Phase 3 WhatsApp and Telegram adapter tasks: T061-T076 and T079-T082.
4. Complete Phase 4 webhook and booking API tasks: T083-T099 and T106.
5. Validate US1 independently with quickstart Scenarios 1 through 4.

### Incremental Delivery

1. Add Phase 5 calendar read/live update tasks after booking works to deliver US2.
2. Add Cascade Delay tasks T054-T055, T103, T124-T125, and T131 for US3.
3. Add Standby Queue tasks T056-T057, T104, T126, and T132 for US4.
4. Run future-channel conformance tasks T077-T082 before declaring US5 complete.

## Format Validation

All implementation tasks use markdown checkboxes, sequential task IDs, optional `[P]` parallel markers, exact file paths, and explicit trace references to FR, APR, data model, or contract invariants.
