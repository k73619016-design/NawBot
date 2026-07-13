import type { z } from "zod";

import {
  auditIdSchema,
  bookingIdSchema,
  channelIdSchema,
  clinicIdSchema,
  delayIdSchema,
  doctorIdSchema,
  holdIdSchema,
  notificationIdSchema,
  patientIdSchema,
  slotIdSchema,
  standbyIdSchema,
} from "./ids.js";
import type {
  AuditId,
  BookingId,
  ChannelId,
  ClinicId,
  DelayId,
  DoctorId,
  HoldId,
  NotificationId,
  PatientId,
  SlotId,
  StandbyId,
} from "./ids.js";
import { err, ok, validationError, type Result } from "./result.js";

export function parseBoundary<T>(
  schema: z.ZodType<T>,
  input: unknown,
  context?: string,
): Result<T> {
  const parsed = schema.safeParse(input);
  if (parsed.success) {
    return ok(parsed.data);
  }

  return err(
    validationError(
      "boundary_validation_failed",
      context ? `Invalid ${context}` : "Invalid boundary payload",
      { issues: parsed.error.issues },
    ),
  );
}

export function parseClinicId(input: unknown): Result<ClinicId> {
  return parseBoundary(clinicIdSchema, input, "clinicId");
}

export function parseDoctorId(input: unknown): Result<DoctorId> {
  return parseBoundary(doctorIdSchema, input, "doctorId");
}

export function parsePatientId(input: unknown): Result<PatientId> {
  return parseBoundary(patientIdSchema, input, "patientId");
}

export function parseChannelId(input: unknown): Result<ChannelId> {
  return parseBoundary(channelIdSchema, input, "channelId");
}

export function parseSlotId(input: unknown): Result<SlotId> {
  return parseBoundary(slotIdSchema, input, "slotId");
}

export function parseHoldId(input: unknown): Result<HoldId> {
  return parseBoundary(holdIdSchema, input, "holdId");
}

export function parseBookingId(input: unknown): Result<BookingId> {
  return parseBoundary(bookingIdSchema, input, "bookingId");
}

export function parseDelayId(input: unknown): Result<DelayId> {
  return parseBoundary(delayIdSchema, input, "delayId");
}

export function parseStandbyId(input: unknown): Result<StandbyId> {
  return parseBoundary(standbyIdSchema, input, "standbyId");
}

export function parseNotificationId(input: unknown): Result<NotificationId> {
  return parseBoundary(notificationIdSchema, input, "notificationId");
}

export function parseAuditId(input: unknown): Result<AuditId> {
  return parseBoundary(auditIdSchema, input, "auditId");
}
