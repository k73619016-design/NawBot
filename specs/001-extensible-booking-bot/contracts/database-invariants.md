# Contract: Database Invariants

PostgreSQL enforces schedule correctness beyond application-layer checks.

## Patient Identity

- Unique patient identity: `(clinic_id, verified_phone_number)`.
- Patient channels link to a patient only after verified phone ownership or staff-approved verification.
- Telegram rows without `contact_granted_at` cannot progress to slot display or booking confirmation.

## Booking Uniqueness

- A doctor/time slot can have at most one confirmed active booking.
- Booking confirmation must run in one transaction that validates active hold, patient verification, clinic scope, slot eligibility, and audit event creation.
- Concurrent confirmations must produce exactly one success.

## Temporary Slot Holds

- Hold creation stores database `created_at` and `expires_at = created_at + interval '5 minutes'`.
- Only one active, non-expired hold may block a slot.
- Confirmation predicate requires `status = 'active'` and `expires_at > database_now`.
- Expired holds are treated as unavailable for confirmation and releasable for new holds.
- Cleanup/release may be scheduled, triggered, or RPC-driven, but no query may treat an expired hold as slot-blocking.

## Timezone

- Slots store UTC instants and clinic-local date/time fields computed from explicit clinic timezone.
- First-release validation must cover `Asia/Kabul` opening/closing boundaries, day changes, hold expiry, Cascade Delay, and standby offer expiry.
- Application code must not infer clinic local time from the Worker runtime timezone.

## Audit

- All booking lifecycle events, identity outcomes, delay actions, standby offers, admin actions, patient confirmations, and delivery outcomes create append-only audit events scoped to clinic.
