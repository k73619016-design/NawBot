# Research: Extensible Doctor Appointment Booking Bot

## Decision: Hono on Cloudflare Workers for backend delivery

**Rationale**: Hono fits the edge HTTP/webhook surface with a small routing layer, typed middleware, and minimal cold-start overhead. Cloudflare Workers matches the required webhook entrypoints and low-latency admin API paths while keeping noncritical work off the request path with `ctx.waitUntil()` or future queueing.

**Alternatives considered**: Node server on a long-running host, rejected because the feature explicitly targets Cloudflare Workers; heavier full-stack frameworks, rejected because webhook and admin API surfaces need clear domain boundaries and low edge overhead.

## Decision: Supabase PostgreSQL as source of truth with Realtime for admin calendar updates

**Rationale**: PostgreSQL provides transactional guarantees for booking uniqueness, temporary hold expiry, audit history, and multi-clinic data ownership. Supabase Realtime can broadcast persisted appointment, slot, delay, standby, and verification changes to the Astro admin calendar within the 5-second target.

**Alternatives considered**: Durable Objects as the primary schedule store, rejected because the requested persistent data layer is Supabase PostgreSQL; polling-only calendar refresh, rejected because FR-012 and APR-003 require live updates without manual refresh.

## Decision: Project-owned `IMessagingProvider` adapter port

**Rationale**: The constitution and APR-001/APR-002 require core business rules to be independent of WhatsApp, Telegram, and future channel contracts. A port with normalized inbound messages, contact grants, outbound notifications, delivery receipts, and channel capabilities lets booking logic remain channel-neutral.

**Alternatives considered**: Calling vendor SDKs directly from booking use cases, rejected because it couples platform payloads to core behavior; a shared generic webhook model only, rejected because outbound delivery, contact requesting, and capability differences also need abstraction.

## Decision: Verified phone number is the canonical patient identity key

**Rationale**: FR-024 and FR-025 require cross-channel merging by verified phone number. WhatsApp can usually provide phone identity through platform metadata; Telegram must explicitly request contact sharing before identity verification, slot display, booking confirmation, or appointment management.

**Alternatives considered**: Channel-specific patient IDs, rejected because they fragment cross-channel history; email or name matching, rejected because the spec requires phone identity and healthcare workflows need explicit verification and consent.

## Decision: Time calculations use explicit clinic-local timezone, initially `Asia/Kabul`

**Rationale**: APR-007/APR-008 and the planning constraints require date, time, slot hold, Cascade Delay, Standby Queue, reminder, expiry, and calendar boundaries to avoid edge runtime drift. Domain functions must accept a clinic timezone and avoid relying on the JavaScript runtime default timezone.

**Alternatives considered**: Store and compute with runtime-local dates, rejected because Workers do not represent clinic local time; UTC-only user flows, rejected because clinic operating hours, day boundaries, and patient-facing slots are local-time concepts.

## Decision: Database-level 5-minute temporary hold expiry

**Rationale**: FR-026/FR-027 and SC-010 require holds to release exactly 5 minutes after creation and prevent ghost-locking. PostgreSQL should store `expires_at = created_at + interval '5 minutes'`, enforce confirmation only for active holds, and expose cleanup/release behavior through scheduled jobs, RPC, or transactional predicates that treat expired holds as unavailable for confirmation and releasable for new holds.

**Alternatives considered**: Worker-only timers, rejected because edge workers cannot guarantee durable timers across requests; frontend timers, rejected because patient clients are untrusted and can disconnect; adapter-local timers, rejected because holds must be global across channels.

## Decision: Astro admin UI follows `PRODUCT.md` design constraints

**Rationale**: The dashboard must make operational truth visible without generic SaaS patterns. UI tasks should encode calm clinical tone, clear focus states, non-color-only status indicators, keyboard navigation, readable type, and restrained visual hierarchy for schedules, delays, standby state, verification, and exceptions.

**Alternatives considered**: Generic dashboard component kit without product token mapping, rejected because `PRODUCT.md` requires a distinctive clinical operations interface; decorative metrics-first layout, rejected because the product emphasizes live schedule truth and exception handling.
