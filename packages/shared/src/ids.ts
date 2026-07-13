import { z } from "zod";

export const clinicIdSchema = z.string().uuid().brand<"ClinicId">();
export type ClinicId = z.infer<typeof clinicIdSchema>;

export const doctorIdSchema = z.string().uuid().brand<"DoctorId">();
export type DoctorId = z.infer<typeof doctorIdSchema>;

export const patientIdSchema = z.string().uuid().brand<"PatientId">();
export type PatientId = z.infer<typeof patientIdSchema>;

export const channelIdSchema = z.string().uuid().brand<"ChannelId">();
export type ChannelId = z.infer<typeof channelIdSchema>;

export const slotIdSchema = z.string().uuid().brand<"SlotId">();
export type SlotId = z.infer<typeof slotIdSchema>;

export const holdIdSchema = z.string().uuid().brand<"HoldId">();
export type HoldId = z.infer<typeof holdIdSchema>;

export const bookingIdSchema = z.string().uuid().brand<"BookingId">();
export type BookingId = z.infer<typeof bookingIdSchema>;

export const delayIdSchema = z.string().uuid().brand<"DelayId">();
export type DelayId = z.infer<typeof delayIdSchema>;

export const standbyIdSchema = z.string().uuid().brand<"StandbyId">();
export type StandbyId = z.infer<typeof standbyIdSchema>;

export const notificationIdSchema = z.string().uuid().brand<"NotificationId">();
export type NotificationId = z.infer<typeof notificationIdSchema>;

export const auditIdSchema = z.string().uuid().brand<"AuditId">();
export type AuditId = z.infer<typeof auditIdSchema>;

export const systemIdSchemas = {
  clinic: clinicIdSchema,
  doctor: doctorIdSchema,
  patient: patientIdSchema,
  channel: channelIdSchema,
  slot: slotIdSchema,
  hold: holdIdSchema,
  booking: bookingIdSchema,
  delay: delayIdSchema,
  standby: standbyIdSchema,
  notification: notificationIdSchema,
  audit: auditIdSchema,
} as const;
