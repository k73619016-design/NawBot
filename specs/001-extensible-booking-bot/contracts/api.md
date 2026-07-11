# Contract: Hono API Surface

All routes run on Cloudflare Workers through Hono and validate request/response bodies at the boundary.

## Webhooks

`POST /webhooks/whatsapp`

- Input: WhatsApp provider payload as `unknown` at the route boundary.
- Behavior: validate signature, parse through `WhatsAppMessagingProvider`, enqueue/execute normalized booking use case, persist audit event.
- Response: `200 { "accepted": true }` for accepted payloads; structured 4xx for validation/signature failure.

`POST /webhooks/telegram`

- Input: Telegram update payload as `unknown` at the route boundary.
- Behavior: validate bot secret if configured, parse through `TelegramMessagingProvider`, require contact sharing before slot display when phone is missing.
- Response: `200 { "accepted": true }` for accepted payloads.

## Admin API

`GET /admin/calendar`

- Query: `clinicId`, `date`, optional `doctorId`, `appointmentStatus`, `verificationStatus`, `channelType`, `delayStatus`, `standbyStatus`.
- Response: calendar slots, appointments, delay markers, standby indicators, verification status, and Realtime subscription metadata scoped to authorized clinic.

`POST /admin/slots/:slotId/status`

- Input: availability/status change with reason.
- Behavior: authorize clinic admin, update slot, publish audit and Realtime event, notify affected patients when required.

`POST /admin/delays/cascade`

- Input: `clinicId`, `doctorId`, `durationMinutes`, `startsFrom`, `handlingRules`.
- Behavior: compute shifts in clinic timezone, persist delay event, flag exceptions, notify affected patients.

`POST /admin/standby/:bookingId`

- Input: standby placement reason and optional priority inputs.
- Behavior: close/mark missed appointment as appropriate, create queue entry, notify patient.

## Patient Booking API Internals

Implementation may expose internal route handlers for normalized booking use cases, but external patient interaction enters through messaging webhooks only for the first release.
