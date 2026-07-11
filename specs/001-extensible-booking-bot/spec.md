# Feature Specification: Extensible Doctor Appointment Booking Bot

**Feature Branch**: `[002-extensible-booking-bot]`

**Created**: 2026-07-11

**Status**: Draft

**Input**: User description: "Build an extensible Doctor Appointment Booking Bot tailored for clinics. The system must natively support WhatsApp and Telegram, with an architecture that allows adding future channels easily. It handles real-time slot availability, booking confirmation, and automated identity verification. It requires a live-updating admin calendar dashboard. Key features include a 'Cascade Delay' to shift schedules if a doctor is late, and a 'Standby Queue' for late arrivals."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Patient Books Through Supported Channels (Priority: P1)

A patient uses WhatsApp or Telegram to find real-time clinic appointment availability, verify their identity, select an eligible doctor slot, and receive a clear booking confirmation in the same channel.

**Why this priority**: Patient self-service booking is the core value of the feature. It must work reliably on both launch channels before clinic operations can depend on it.

**Independent Test**: Can be fully tested by completing separate booking conversations through WhatsApp and Telegram, verifying the patient, selecting available slots, confirming appointments, and checking that the admin calendar reflects both bookings.

**Acceptance Scenarios**:

1. **Given** a patient starts a booking conversation through WhatsApp, **When** they complete identity verification and choose an available slot, **Then** the appointment is confirmed and the patient receives complete booking details through WhatsApp.
2. **Given** a patient starts a booking conversation through Telegram, **When** the bot needs to identify the patient, **Then** Telegram explicitly asks the patient to share phone number access before identity verification can continue.
3. **Given** a patient asks for appointments with a doctor, specialty, visit type, or date, **When** matching slots exist, **Then** the bot shows only slots that are currently available and eligible for that patient.
4. **Given** two patients attempt to reserve the same slot from different channels, **When** one booking is confirmed first, **Then** the other patient is told the slot is unavailable and receives current alternatives.
5. **Given** the same patient uses WhatsApp and Telegram with the same verified phone number, **When** they continue booking or appointment management in either channel, **Then** the system treats both conversations as the same patient relationship.

---

### User Story 2 - Clinic Admin Operates a Live Calendar Dashboard (Priority: P2)

A clinic admin uses a live-updating calendar dashboard to monitor doctors, slots, appointments, verification status, channel activity, delays, and standby queue activity across clinic operations.

**Why this priority**: Clinic staff need real-time visibility and operational control so automated patient conversations do not create schedule conflicts or front-desk blind spots.

**Independent Test**: Can be fully tested by creating and changing appointments from patient channels and admin actions, then verifying the calendar updates without manual refresh and exposes the right operational controls.

**Acceptance Scenarios**:

1. **Given** a patient books, cancels, verifies, or joins standby through any supported channel, **When** the change is complete, **Then** the admin calendar shows the updated state within 5 seconds.
2. **Given** a clinic admin views the calendar, **When** they filter by doctor, date, appointment state, verification state, patient channel, delay state, or standby state, **Then** the calendar shows matching appointments and hides unrelated records.
3. **Given** a clinic admin changes slot availability or appointment status, **When** the change is saved, **Then** affected patient conversations and calendar views reflect the updated schedule.
4. **Given** doctors or appointments have active delays, conflicts, or standby candidates, **When** the admin opens the calendar, **Then** those operational priorities are visually distinguishable.

---

### User Story 3 - Clinic Applies Cascade Delay for Late Doctors (Priority: P3)

When a doctor is late, a clinic admin applies a Cascade Delay that shifts affected appointments, flags exceptions, and notifies impacted patients through their active channels.

**Why this priority**: Doctor lateness is common in clinics, and clinics need a fast, transparent way to reduce patient confusion while protecting schedule integrity.

**Independent Test**: Can be fully tested by applying a delay to a doctor's schedule with appointments across WhatsApp and Telegram patients, then verifying schedule shifts, exception handling, and channel-specific patient notifications.

**Acceptance Scenarios**:

1. **Given** a doctor is marked 20 minutes late, **When** the admin applies Cascade Delay from the next appointment onward, **Then** affected appointments shift according to clinic rules without overlapping blocked or unavailable time.
2. **Given** affected patients use different supported channels, **When** the delay is applied, **Then** each patient receives the updated time and confirmation instructions through their active channel.
3. **Given** a shifted appointment would exceed clinic closing time, doctor break time, or patient constraints, **When** Cascade Delay is applied, **Then** the appointment is flagged for admin resolution instead of silently moving.
4. **Given** a Cascade Delay has been applied, **When** the admin reviews the calendar, **Then** shifted appointments, unchanged appointments, and unresolved exceptions are clearly distinguishable.

---

### User Story 4 - Late Arrival Enters Standby Queue (Priority: P4)

When a patient arrives late or misses their slot, clinic staff can place them in a Standby Queue so they may be offered a later opportunity without disrupting confirmed appointments.

**Why this priority**: Clinics need a fair way to handle late arrivals while minimizing unused doctor time and preserving the schedule for on-time patients.

**Independent Test**: Can be fully tested by marking a patient late, adding them to standby, creating or detecting an eligible gap, offering the opportunity through the patient's active channel, and confirming the resulting calendar change.

**Acceptance Scenarios**:

1. **Given** a patient is late beyond the clinic grace period, **When** staff add them to Standby Queue, **Then** the patient receives their standby status, expectations, and response rules through their active channel.
2. **Given** multiple late arrivals are in standby, **When** a compatible gap appears, **Then** the system offers the opportunity according to queue order, doctor compatibility, appointment type, urgency, and patient responsiveness rules.
3. **Given** a standby patient does not respond within the allowed time, **When** the offer expires, **Then** the next eligible standby patient is offered the opportunity and the calendar records the expiry.
4. **Given** a standby patient accepts a later opportunity, **When** the assignment is confirmed, **Then** the original missed appointment remains closed and the calendar records the standby placement.

---

### User Story 5 - Future Channels Can Be Added Consistently (Priority: P5)

A product or integration team can add another patient messaging channel in the future while preserving the same booking, verification, notification, delay, standby, and dashboard behavior.

**Why this priority**: The system must not become tied to WhatsApp or Telegram. Future channel growth is an explicit product requirement and must be verifiable early.

**Independent Test**: Can be tested by reviewing and validating a third-channel integration plan or test channel that reuses the same patient journey, appointment rules, notification events, and dashboard updates without changing core clinic behavior.

**Acceptance Scenarios**:

1. **Given** a future channel is being added, **When** it receives patient booking messages, **Then** the same appointment discovery, verification, confirmation, cancellation, delay, and standby rules apply as WhatsApp and Telegram.
2. **Given** a future channel has different message length, formatting, or interaction limitations, **When** patient messages are presented, **Then** the user-visible outcome remains equivalent unless a limitation is explicitly documented.
3. **Given** a future channel sends booking or response events, **When** those events are processed, **Then** the admin calendar and audit history record the channel, patient action, and resulting appointment state consistently.

### Edge Cases

- A patient fails automated identity verification but still needs care; the bot must route the case for clinic staff review instead of completing booking automatically.
- A patient switches between WhatsApp and Telegram during the same clinic relationship; the system must use the verified phone number as the global unique patient identifier to preserve identity, consent, and appointment continuity without duplicate patient records.
- A Telegram patient has not granted phone number access; the bot must explicitly request phone number sharing and must not complete identity verification or booking confirmation until the required phone number is available.
- A channel message is delayed, duplicated, or delivered out of order; appointment state must remain accurate and avoid duplicate confirmations.
- A patient stops responding while a slot is temporarily held; the hold must expire exactly 5 minutes after it is created and the patient must be told how to resume with current availability.
- A doctor has no available slots for the requested doctor, specialty, or date; the bot must offer eligible alternatives such as another date, doctor, visit type, or standby path where allowed.
- A clinic admin applies Cascade Delay while new patient bookings are in progress; patients must see updated availability before confirmation.
- A delayed appointment conflicts with clinic closing time, doctor break time, or patient constraints; the system must flag the conflict for manual resolution.
- A patient cancels shortly before their appointment; eligible standby patients must be considered before the slot is broadly offered.
- A standby offer expires because the patient does not respond; the offer must not remain reserving the slot.
- The admin calendar loses live connectivity; admins must see the latest known state and be alerted that live updates are degraded.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST allow patients to start, continue, and complete appointment booking conversations through WhatsApp and Telegram at launch.
- **FR-002**: System MUST support adding future patient messaging channels without changing clinic scheduling rules, appointment lifecycle states, identity verification rules, Cascade Delay rules, Standby Queue rules, or admin calendar behavior.
- **FR-003**: System MUST identify and record the patient channel used for each conversation, notification, booking action, patient response, and delivery outcome.
- **FR-004**: System MUST verify patient identity automatically before confirming an appointment using clinic-approved identity attributes and consent rules.
- **FR-005**: System MUST route failed, ambiguous, expired, or high-risk identity verification attempts to clinic staff for review without exposing sensitive mismatch details to the patient.
- **FR-006**: System MUST show patients only appointment slots that are currently available and eligible for their selected clinic, doctor, specialty, visit type, date, verification state, and clinic rules.
- **FR-007**: System MUST prevent duplicate confirmed bookings when multiple patients or admins act on the same slot at nearly the same time.
- **FR-008**: System MUST confirm successful bookings with doctor, date, time, clinic location or visit channel, preparation instructions, arrival guidance, and cancellation or reschedule options.
- **FR-009**: System MUST notify patients when a booking is confirmed, fails, expires, changes, is cancelled, is delayed, receives a standby offer, or requires staff review.
- **FR-010**: System MUST allow clinic admins to view a live calendar by doctor, date, appointment status, verification status, patient channel, delay status, and standby status.
- **FR-011**: System MUST allow clinic admins to change slot availability, appointment status, patient standby status, and doctor delay status within their authorized clinic scope.
- **FR-012**: System MUST update the admin calendar after booking, cancellation, verification, Cascade Delay, and Standby Queue changes without requiring manual refresh.
- **FR-013**: System MUST allow clinic admins to apply a Cascade Delay by selecting the affected doctor, delay duration, starting appointment or time, and clinic-approved handling rules.
- **FR-014**: System MUST shift affected appointments during Cascade Delay while preserving appointment order unless clinic rules or manual admin choices specify otherwise.
- **FR-015**: System MUST identify Cascade Delay exceptions that cannot be shifted safely and require admin resolution.
- **FR-016**: System MUST notify affected patients through their active channel when Cascade Delay changes their appointment time or requires confirmation.
- **FR-017**: System MUST allow clinic staff to place late arrivals into a Standby Queue after the clinic grace period or by authorized manual decision.
- **FR-018**: System MUST rank Standby Queue entries using clear clinic rules that consider queue order, doctor compatibility, appointment type, urgency, and patient responsiveness.
- **FR-019**: System MUST offer available standby opportunities to eligible patients through their active channel and enforce response windows before moving to the next eligible patient.
- **FR-020**: System MUST record appointment lifecycle events, identity verification outcomes, delay actions, standby offers, admin actions, patient confirmations, and channel delivery outcomes for clinic audit and dispute resolution.
- **FR-021**: System MUST protect patient information in conversations and dashboard views according to the user's role, clinic privacy expectations, and patient consent.
- **FR-022**: System MUST support multiple clinics and doctors without allowing one clinic's admins or patients to access another clinic's schedules or patient details.
- **FR-023**: System MUST explicitly request phone number access from Telegram patients before automated identity verification, booking confirmation, cross-channel merge, or appointment management can proceed.
- **FR-024**: System MUST use the verified phone number as the global unique patient identifier across WhatsApp, Telegram, and future patient messaging channels.
- **FR-025**: System MUST merge cross-channel patient activity into one patient relationship when WhatsApp, Telegram, or a future channel presents the same verified phone number.
- **FR-026**: System MUST place temporary appointment slot holds for exactly 5 minutes and automatically release the slot when the hold expires without confirmation.
- **FR-027**: System MUST tell patients when a 5-minute slot hold expires and require them to choose from current availability before continuing.

### Architecture & Performance Requirements

- **APR-001**: Core booking, identity verification, scheduling, Cascade Delay, Standby Queue, notification, and audit behavior MUST remain independent of any single patient messaging platform.
- **APR-002**: External platform differences MUST NOT change core business rules or user-visible outcomes except where the platform capability is explicitly constrained and documented.
- **APR-003**: Patients and admins MUST see booking, delay, cancellation, verification, and standby changes reflected within 5 seconds during normal clinic operating load.
- **APR-004**: Booking confirmation MUST remain accurate under simultaneous booking attempts from WhatsApp, Telegram, the admin calendar, and future channels, with no duplicate confirmed appointments for the same doctor and time slot.
- **APR-005**: The feature MUST support at least 50 active clinic admin calendar sessions and 500 concurrent patient booking conversations per clinic without user-visible degradation in the core booking flow.
- **APR-006**: Performance MUST be validated with scenarios covering concurrent slot booking across multiple channels, live calendar updates, identity verification, Cascade Delay on a full doctor schedule, Standby Queue offer expiry, and notification delivery.
- **APR-007**: All date, time, slot hold, Cascade Delay, Standby Queue, reminder, expiry, and calendar calculations MUST be computed relative to the clinic's configured local timezone, such as Asia/Kabul, rather than the execution environment's default timezone.
- **APR-008**: Timezone behavior MUST be validated with scenarios covering clinic opening and closing boundaries, day changes, 5-minute slot hold expiry, Cascade Delay shifts, and standby offer expiry in the clinic's local timezone.

### Key Entities

- **Clinic**: A healthcare practice using the bot; defines operating hours, privacy rules, admin access, doctor roster, appointment policies, standby policy, channel availability, and delay handling defaults.
- **Doctor**: A provider whose schedule contains bookable slots, unavailable periods, delays, visit constraints, and appointment types.
- **Patient**: A person seeking care; uses the verified phone number as the global unique identifier and includes identity verification status, channel identities, preferred active channel, consent state, clinic relationship, appointment history, and standby eligibility.
- **Patient Channel**: A communication route such as WhatsApp, Telegram, or a future channel; includes channel identity, consent state, interaction capabilities, delivery status, and patient preference.
- **Appointment Slot**: A clinic-local time window that can be available, held for exactly 5 minutes, booked, shifted, blocked, expired, cancelled, or assigned from standby.
- **Temporary Slot Hold**: A short reservation created while a patient confirms a slot; expires exactly 5 minutes after creation if the patient has not completed booking confirmation.
- **Appointment Booking**: A confirmed or in-progress reservation connecting a patient, doctor, clinic, slot, visit type, verification status, active patient channel, and lifecycle state.
- **Identity Verification Record**: The outcome of automated patient identity checks, including whether verification passed, failed, expired, or requires staff review.
- **Admin Calendar View**: The clinic staff view of live appointment operations, including filters, status indicators, doctor schedules, delays, standby entries, and conflict alerts.
- **Cascade Delay Event**: A schedule adjustment initiated because a doctor is late; includes delay duration, affected appointments, patient notifications, exceptions, and admin decisions.
- **Standby Queue Entry**: A late arrival or waiting patient request for a later opportunity; includes queue position, eligibility, active channel, response window, offer history, and final outcome.
- **Clinic Admin**: An authorized staff user who monitors live operations and can adjust schedules, delays, standby entries, appointments, and channel-related patient communication.
- **Notification**: A patient-facing or admin-facing message about booking, verification, delay, standby, cancellation, expiry, delivery failure, or required action.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: At least 90% of eligible patients can complete identity verification and appointment booking through either WhatsApp or Telegram in under 3 minutes without staff assistance.
- **SC-002**: 100% of confirmed appointments are unique per doctor and time slot during concurrent booking validation across WhatsApp, Telegram, and admin calendar actions.
- **SC-003**: 95% of patient-visible slot availability and admin calendar changes appear within 5 seconds during normal clinic operating load.
- **SC-004**: Clinic admins can apply a Cascade Delay to a doctor's remaining daily schedule and identify unresolved exceptions in under 2 minutes.
- **SC-005**: At least 85% of affected patients receive a clear booking, delay, cancellation, verification, or standby notification within 30 seconds of the triggering event.
- **SC-006**: Standby Queue handling reduces unused appointment gaps caused by late arrivals or last-minute cancellations by at least 25% during clinic pilot measurement.
- **SC-007**: Clinic staff can locate any appointment's booking, verification, channel, delay, standby, notification, and admin action history in under 60 seconds.
- **SC-008**: At least 80% of surveyed clinic admins rate the live calendar's schedule visibility, delay handling, and standby handling as "easy" or better after pilot use.
- **SC-009**: A future patient channel can be validated against the same core booking scenarios with no changes to clinic scheduling rules, appointment lifecycle states, or admin calendar workflows.
- **SC-010**: 100% of unconfirmed temporary slot holds release at the 5-minute expiry point during validation, with no slot remaining unavailable after expiry.
- **SC-011**: 100% of validated schedule, hold, delay, standby, and calendar boundary scenarios use the clinic's configured local timezone rather than the execution environment timezone.

## Assumptions

- WhatsApp and Telegram are the required launch channels for patient conversations and notifications.
- Patients consent to receive appointment-related messages through the channel they choose, and clinics can define which channels are available to their patients.
- Telegram does not provide phone number identity by default, so Telegram patients must explicitly share phone number access before verification or booking confirmation.
- The verified phone number is the canonical patient identity key across channels; any future exceptions require a separate specification update.
- Each clinic has a configured local timezone used for all schedule and expiry calculations; Asia/Kabul is a representative example for clinics operating in Afghanistan.
- Clinics define their own operating hours, doctor schedules, slot durations, late-arrival grace periods, standby rules, delay handling defaults, and patient communication policies.
- Automated identity verification uses clinic-approved patient attributes and routes uncertain cases to staff review instead of blocking care permanently.
- The first release focuses on appointment discovery, booking, operational schedule management, automated identity verification, live admin calendar visibility, Cascade Delay, Standby Queue, and notifications.
- Payments, insurance claims, prescriptions, clinical triage, medical advice, and electronic health record synchronization are outside this feature's scope unless added by a later specification.
- Admin calendar users are authenticated clinic staff with role-appropriate access to patient and schedule information.
- Patient-facing wording must be clear, privacy-conscious, channel-appropriate, and suitable for non-technical users.
