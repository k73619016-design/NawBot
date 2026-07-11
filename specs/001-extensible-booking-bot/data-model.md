# Data Model: Extensible Doctor Appointment Booking Bot

## Clinic

Fields: `id`, `name`, `timezone` defaulting to `Asia/Kabul`, `operating_hours`, `privacy_rules`, `appointment_policies`, `standby_policy`, `delay_defaults`, `enabled_channels`, `created_at`, `updated_at`.

Relationships: owns doctors, admins, slots, appointments, patients, policies, and audit events.

Validation rules: timezone must be an IANA timezone; first release validates `Asia/Kabul` scenarios. Admin and patient access must always be scoped by clinic.

## Doctor

Fields: `id`, `clinic_id`, `display_name`, `specialties`, `visit_types`, `status`, `schedule_rules`, `break_periods`, `created_at`, `updated_at`.

Relationships: belongs to one clinic; owns appointment slots, bookings, delay events, and standby compatibility rules.

Validation rules: doctor availability cannot overlap break/unavailable periods; slot generation must use clinic timezone.

## Patient

Fields: `id`, `clinic_id`, `verified_phone_number`, `verification_status`, `consent_state`, `preferred_channel_id`, `created_at`, `updated_at`.

Relationships: belongs to one clinic; has many patient channels, bookings, verification records, standby entries, and notifications.

Validation rules: unique `(clinic_id, verified_phone_number)`; phone number must be verified before showing slots or confirming bookings; cross-channel activity merges into this patient record by verified phone number.

## Patient Channel

Fields: `id`, `patient_id`, `clinic_id`, `channel_type`, `channel_subject`, `capabilities`, `contact_granted_at`, `consent_state`, `delivery_status`, `last_interaction_at`.

Relationships: belongs to patient and clinic; used by conversations, notifications, and delivery receipts.

Validation rules: unique `(clinic_id, channel_type, channel_subject)`; Telegram channels must have a verified contact grant before slot display, identity verification, booking confirmation, or appointment management.

## Appointment Slot

Fields: `id`, `clinic_id`, `doctor_id`, `starts_at_utc`, `ends_at_utc`, `local_date`, `local_start_time`, `timezone`, `visit_type`, `status`, `capacity`, `created_at`, `updated_at`.

Relationships: belongs to doctor and clinic; may have active temporary hold or confirmed booking.

Validation rules: computed from clinic timezone; cannot overlap blocked/unavailable periods; confirmed bookings must be unique for the doctor/time window.

State transitions: `available -> held -> booked`; `available -> blocked`; `held -> available` when expired/released; `booked -> shifted|cancelled|completed|missed`.

## Temporary Slot Hold

Fields: `id`, `slot_id`, `clinic_id`, `patient_id`, `channel_id`, `created_at`, `expires_at`, `status`, `released_at`, `confirmed_booking_id`.

Relationships: belongs to slot, patient, channel, and clinic; may become one appointment booking.

Validation rules: `expires_at` equals `created_at + 5 minutes`; only one active non-expired hold per slot; confirmation must be rejected when `expires_at <= database_now`; expired holds must not keep a slot unavailable.

State transitions: `active -> confirmed`; `active -> expired`; `active -> released`; terminal states do not return to active.

## Appointment Booking

Fields: `id`, `clinic_id`, `doctor_id`, `patient_id`, `slot_id`, `active_channel_id`, `visit_type`, `status`, `verification_status`, `booked_at`, `starts_at_utc`, `ends_at_utc`, `timezone`, `source`, `created_at`, `updated_at`.

Relationships: belongs to clinic, doctor, patient, slot, and active channel; has audit events, notifications, delay adjustments, and possible standby placement.

Validation rules: unique confirmed booking per doctor/time slot; patient must have verified phone number; booking confirmation occurs in one transaction with hold validation and audit event creation.

State transitions: `pending_verification -> held -> confirmed`; `confirmed -> delayed|shifted|cancelled|completed|missed|standby_reassigned`; failed verification routes to staff review.

## Identity Verification Record

Fields: `id`, `clinic_id`, `patient_id`, `channel_id`, `verified_phone_number`, `status`, `method`, `review_reason`, `created_at`, `expires_at`, `reviewed_by_admin_id`.

Validation rules: failed, ambiguous, expired, or high-risk attempts route to staff review without exposing mismatch details to the patient.

State transitions: `pending -> passed|failed|expired|requires_staff_review`; `requires_staff_review -> passed|failed` by authorized admin.

## Cascade Delay Event

Fields: `id`, `clinic_id`, `doctor_id`, `duration_minutes`, `starts_from_time`, `handling_rules`, `status`, `created_by_admin_id`, `created_at`, `applied_at`.

Relationships: affects many appointment bookings and produces notifications, exceptions, and audit events.

Validation rules: shifted appointments must preserve order unless clinic rules/admin choices specify otherwise; conflicts with closing time, breaks, or patient constraints become exceptions.

State transitions: `draft -> applied`; `applied -> partially_resolved|resolved`; exceptions require admin resolution.

## Standby Queue Entry

Fields: `id`, `clinic_id`, `patient_id`, `doctor_id`, `missed_booking_id`, `visit_type`, `priority_inputs`, `queue_position`, `status`, `active_offer_id`, `created_at`, `updated_at`.

Relationships: belongs to patient and clinic; may target doctor/visit type; has offer history and resulting booking.

Validation rules: ranking considers queue order, doctor compatibility, appointment type, urgency, and responsiveness; accepted standby placement does not reopen the missed appointment.

State transitions: `waiting -> offered -> accepted|expired|declined|cancelled|placed`; expired offers advance to next eligible entry.

## Notification

Fields: `id`, `clinic_id`, `patient_id`, `channel_id`, `type`, `payload`, `status`, `delivery_receipt`, `created_at`, `sent_at`, `failed_at`.

Validation rules: patient-facing copy must be plain, privacy-conscious, and channel-appropriate; delivery outcome must be recorded for audit.

## Admin User and Calendar View

Fields: `id`, `clinic_id`, `role`, `display_name`, `permissions`, `created_at`, `updated_at`; calendar view filters include doctor, date, appointment state, verification state, channel, delay state, and standby state.

Validation rules: every admin operation must be scoped to authorized clinic and role permissions; degraded Realtime connectivity must be visible in the dashboard.

## Audit Event

Fields: `id`, `clinic_id`, `actor_type`, `actor_id`, `subject_type`, `subject_id`, `event_type`, `metadata`, `created_at`.

Validation rules: record booking lifecycle events, identity outcomes, delay actions, standby offers, admin actions, patient confirmations, and channel delivery outcomes for clinic audit and dispute resolution.
