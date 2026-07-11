# Quickstart: Extensible Doctor Appointment Booking Bot

This guide defines validation scenarios for the planned implementation. Exact commands may change after scaffolding, but the tasks phase must preserve these validation outcomes.

## Prerequisites

- Node.js and pnpm installed for the TypeScript monorepo.
- Supabase local development stack or isolated Supabase test project.
- Cloudflare Wrangler for Worker local development and generated Worker types.
- WhatsApp and Telegram webhook fixtures or sandbox credentials.
- Clinic seed data using timezone `Asia/Kabul`, at least two doctors, available slots, blocked periods, one late doctor scenario, and standby policy rules.

## Setup

1. Install dependencies: `pnpm install`.
2. Generate Worker environment types: `pnpm --filter api wrangler types`.
3. Start Supabase local/test services and apply migrations: `pnpm --filter db db:migrate:test`.
4. Seed clinic, doctors, slots, admins, and patient fixtures: `pnpm --filter db db:seed:test`.
5. Start the Hono Worker API locally: `pnpm --filter api dev`.
6. Start the Astro admin dashboard: `pnpm --filter admin dev`.

## Scenario 1: Patient books through WhatsApp

Expected result: A WhatsApp fixture with a verified phone number can request eligible availability, create a 5-minute hold, confirm before expiry, receive booking details, and produce a live admin calendar update within 5 seconds.

Validation commands: run domain booking tests, Hono webhook tests, and an e2e flow that checks the calendar state after confirmation.

## Scenario 2: Telegram requires contact sharing before slots

Expected result: A Telegram fixture without contact grant receives an explicit contact-sharing request and cannot see slots, verify identity, confirm booking, or manage appointments until the verified phone number is available.

Validation commands: run Telegram adapter contract tests and booking-flow tests for denied slot display before contact grant.

## Scenario 3: Concurrent booking prevents duplicates

Expected result: Two patients or an admin and patient racing for the same doctor/time slot produce exactly one confirmed booking; losers receive current alternatives. Database uniqueness and transactional confirmation enforce the outcome.

Validation commands: run database concurrency tests and API integration tests that issue simultaneous confirmation attempts.

## Scenario 4: Temporary hold expires at 5 minutes

Expected result: A hold created at database time `T` has `expires_at = T + interval '5 minutes'`; confirmation at or after expiry fails; the slot becomes available for new holds; the patient receives an expiry message requiring current availability selection.

Validation commands: run database hold-expiry tests with controlled clock/database fixtures and API tests for expired confirmation.

## Scenario 5: Admin calendar receives live updates

Expected result: Booking, cancellation, verification, Cascade Delay, Standby Queue, and admin edits appear in active calendar sessions within 5 seconds during normal test load. If Realtime disconnects, the dashboard displays degraded live connectivity and latest known state.

Validation commands: run Playwright dashboard tests with Supabase Realtime enabled and a disconnected-state test.

## Scenario 6: Cascade Delay in Asia/Kabul

Expected result: Applying a 20-minute delay from a selected appointment shifts eligible appointments in order using Asia/Kabul local clinic boundaries. Conflicts with closing time, doctor breaks, or patient constraints become admin-visible exceptions, and affected patients receive channel-specific notifications.

Validation commands: run scheduling unit tests for timezone boundaries, delay integration tests, and notification adapter contract tests.

## Scenario 7: Standby Queue offer expiry

Expected result: A late patient can be placed in standby after grace period. Compatible gaps are offered according to queue rules. If the response window expires, the offer releases the slot and advances to the next eligible standby patient.

Validation commands: run standby domain tests, database offer-expiry tests, and adapter notification tests.

## Scenario 8: Future channel extensibility

Expected result: `TestMessagingProvider` can pass the same booking, verification, notification, delay, and standby contract tests without changing core scheduling rules, appointment lifecycle states, or admin calendar workflows.

Validation commands: run adapter conformance tests against WhatsApp, Telegram, and Test providers.

## Scenario 9: Product UI constraints

Expected result: The Astro admin calendar uses calm clinical visual hierarchy, readable type, keyboard navigation, focus states, sufficient contrast, non-color-only status indicators, and clear distinction for verification, delay, standby, conflicts, and Realtime degradation.

Validation commands: run Playwright accessibility checks and visual/state tests against `PRODUCT.md`-derived design tokens.
