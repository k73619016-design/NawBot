# Contract: Supabase Realtime Events

Realtime messages are derived from committed PostgreSQL changes. The database remains the source of truth.

## Channels

- `clinic:{clinicId}:calendar`: admin calendar slot, booking, delay, standby, and verification changes.
- `clinic:{clinicId}:operations`: admin-visible exceptions, Realtime health, and audit summaries.

## Event Envelope

```ts
type RealtimeEventEnvelope = {
  eventId: string;
  clinicId: string;
  type: string;
  occurredAt: string;
  timezone: 'Asia/Kabul' | string;
  actor: { type: 'patient' | 'admin' | 'system'; id?: string };
  payload: unknown;
};
```

## Required Event Types

- `slot.updated`: slot availability, hold, block, or release changed.
- `booking.confirmed`: booking confirmed and visible on calendar.
- `booking.cancelled`: booking cancelled and eligible standby evaluation may follow.
- `verification.updated`: patient verification status changed.
- `delay.applied`: Cascade Delay shifted appointments and/or produced exceptions.
- `delay.exception.created`: admin resolution required.
- `standby.entry.updated`: standby queue entry changed.
- `standby.offer.updated`: standby offer sent, accepted, expired, or declined.
- `notification.delivery.updated`: patient notification delivery result changed.

## Delivery Expectations

Admin clients should receive normal-load calendar changes within 5 seconds. Clients must reconcile by refetching `GET /admin/calendar` after reconnect, missed sequence, or degraded Realtime state. UI must show latest known state and a degraded live connectivity indicator when disconnected.
