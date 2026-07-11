# Implementation Plan: Extensible Doctor Appointment Booking Bot

**Branch**: `[001-extensible-booking-bot]` | **Date**: 2026-07-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-extensible-booking-bot/spec.md`; constraints: Hono on Cloudflare Workers, strict TypeScript, Supabase PostgreSQL/Realtime, Astro admin dashboard following `PRODUCT.md`, adapter-based messaging providers, Asia/Kabul timezone computation, verified phone number as global patient identity, and database-level 5-minute temporary slot hold expiry.

## Summary

Build a multi-channel clinic appointment booking system with a Hono Worker API, Astro admin calendar, and Supabase PostgreSQL/Realtime data layer. Core booking, identity, scheduling, Cascade Delay, Standby Queue, notification, and audit behavior live in strict TypeScript domain packages behind project-owned ports. WhatsApp and Telegram details are isolated behind `IMessagingProvider` adapters. All scheduling and expiry logic is computed explicitly in `Asia/Kabul` for the first release.

## Technical Context

**Language/Version**: TypeScript targeting Cloudflare Workers; concrete package versions selected during implementation from current npm releases.

**TypeScript Strictness**: `strict: true`, `noImplicitAny`, `noUncheckedIndexedAccess`, explicit public/domain return types, generated Worker `Env` types from Wrangler, and runtime validation for webhook, admin API, Realtime, and database boundary payloads.

**Primary Dependencies**: Hono, Astro, Supabase JS, PostgreSQL migrations/RPC, schema validation such as Zod or Valibot, timezone-aware date handling with explicit `Asia/Kabul`, WhatsApp Business Cloud API adapter, Telegram Bot API adapter.

**Storage**: Supabase PostgreSQL for clinics, doctors, patients, channels, verification records, slots, holds, bookings, delay events, standby entries, notifications, audit events, and admin authorization. Supabase Realtime broadcasts persisted schedule changes to admin calendar clients.

**Testing**: Vitest for domain, adapter contract, Hono route, and database integration tests; Supabase local/test database for constraint and concurrency validation; Playwright for Astro admin calendar and live-update flows; targeted concurrency scripts for simultaneous booking.

**Target Platform**: Cloudflare Workers for backend API/webhooks and Astro deployable to Cloudflare Pages or Worker-backed output. Admin users access the dashboard in modern browsers; persistent state and websocket-style updates come from Supabase.

**Project Type**: TypeScript web service plus admin web application in a monorepo.

**Performance Goals**: Calendar changes visible within 5 seconds for 95% of normal-load updates; patient notifications queued/sent within 30 seconds for at least 85% of trigger events; no duplicate confirmed bookings under concurrent channel/admin attempts; support at least 50 admin sessions and 500 patient conversations per clinic.

**Edge Performance Targets**: Bounded payload parsing, low cold-start cost, no request-scoped mutable globals, no unbounded buffering, and no noncritical post-response work on the booking critical path. Use `ctx.waitUntil()` or background processing for notification fanout/audit follow-up while preserving PostgreSQL transaction correctness.

**Constraints**: Core logic depends on `IMessagingProvider` and other project-owned ports, never platform SDKs or raw webhook payloads. All time computations are explicit to `Asia/Kabul`. Verified phone number is the global patient identity key. Telegram/future channels without native phone identity must request contact sharing before showing slots. Temporary holds expire exactly 5 minutes after creation through database-enforced release rules.

**Scale/Scope**: Multiple clinics/doctors, WhatsApp and Telegram launch channels, future-channel extensibility, admin calendar operations, identity verification, live availability, booking, Cascade Delay, Standby Queue, notifications, audit history, and role-scoped privacy.

**External Platform Adapters**: `IMessagingProvider` with `WhatsAppMessagingProvider`, `TelegramMessagingProvider`, and `TestMessagingProvider`. Normalized models include `InboundPatientMessage`, `PatientContactGrant`, `OutboundNotification`, `DeliveryReceipt`, and `ChannelCapability`. Raw payload validation and vendor response translation stay inside adapter modules.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Specification Authority**: PASS. Decisions trace to FR-001 through FR-027, APR-001 through APR-008, SC-001 through SC-011, assumptions, and supplied technology constraints.
- **Adapter-Based Architecture Boundaries**: PASS. Platform behavior is isolated in `IMessagingProvider` implementations; core behavior consumes normalized contracts only.
- **Strict TypeScript and Maintainable Code**: PASS. Strict compiler settings, explicit domain/interface types, generated Worker binding types, and boundary validation are required.
- **Edge Performance By Design**: PASS. Edge paths have measurable live-update, notification, concurrency, cold-start, and payload constraints.
- **Verifiable Delivery**: PASS. Each user story has an independent validation path expanded in `quickstart.md`.

## Project Structure

### Documentation (this feature)

```text
specs/001-extensible-booking-bot/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md             # Phase 2 output, not created by /speckit-plan
```

### Source Code (repository root)

```text
apps/
├── api/
│   ├── src/routes/      # Hono routes and webhook entrypoints
│   ├── src/workers/     # Worker bootstrap, Env wiring, middleware
│   ├── src/adapters/    # Worker-facing Supabase/auth/config adapters
│   └── tests/
├── admin/
│   ├── src/components/  # Astro UI constrained by PRODUCT.md
│   ├── src/pages/       # Admin calendar/dashboard pages
│   ├── src/styles/      # Design tokens and accessible states
│   ├── src/realtime/    # Supabase Realtime client integration
│   └── tests/
└── e2e/tests/           # Playwright scenarios

packages/
├── core/src/            # booking, identity, scheduling, notifications, audit, ports
├── core/tests/
├── messaging/src/       # whatsapp, telegram, test-provider adapters
├── messaging/tests/
├── db/migrations/
├── db/src/
├── db/tests/
├── shared/src/          # shared schemas, IDs, result types
└── shared/tests/

supabase/
├── migrations/
└── seed/
```

**Structure Decision**: Use a TypeScript monorepo with deployable apps under `apps/` and reusable domain/integration packages under `packages/`. This keeps the Hono Worker, Astro dashboard, domain logic, messaging adapters, and database migrations independently testable while preserving the adapter boundaries required by the constitution and feature spec.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

## Post-Design Constitution Check

- **Specification Authority**: PASS. `research.md`, `data-model.md`, `contracts/`, and `quickstart.md` map to the active specification, product constraints, and supplied architecture constraints.
- **Adapter-Based Architecture Boundaries**: PASS. `contracts/messaging-provider.md` defines the stable core port and channel capability rules; adapter-specific details are excluded from domain entities.
- **Strict TypeScript and Maintainable Code**: PASS. Contracts require typed interfaces, explicit runtime validation, and no raw external payload access outside boundary modules.
- **Edge Performance By Design**: PASS. Design artifacts include database-level hold expiry, concurrency-safe booking confirmation, Realtime update SLA checks, and Worker edge constraints.
- **Verifiable Delivery**: PASS. `quickstart.md` defines independent validation paths for patient booking, admin live calendar, Cascade Delay, Standby Queue, future channel extensibility, timezone behavior, and temporary hold expiry.
