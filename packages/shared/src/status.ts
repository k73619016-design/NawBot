import { z } from "zod";

export const channelTypeSchema = z.enum(["whatsapp", "telegram", "test"]);
export type ChannelType = z.infer<typeof channelTypeSchema>;

export const appointmentStatusSchema = z.enum([
  "pending_verification",
  "held",
  "confirmed",
  "delayed",
  "shifted",
  "cancelled",
  "completed",
  "missed",
  "standby_reassigned",
]);
export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>;

export const slotStatusSchema = z.enum([
  "available",
  "held",
  "booked",
  "blocked",
  "shifted",
  "cancelled",
  "completed",
  "missed",
]);
export type SlotStatus = z.infer<typeof slotStatusSchema>;

export const holdStatusSchema = z.enum([
  "active",
  "confirmed",
  "expired",
  "released",
]);
export type HoldStatus = z.infer<typeof holdStatusSchema>;

export const verificationStatusSchema = z.enum([
  "pending",
  "passed",
  "failed",
  "expired",
  "requires_staff_review",
]);
export type VerificationStatus = z.infer<typeof verificationStatusSchema>;

export const delayStatusSchema = z.enum([
  "draft",
  "applied",
  "partially_resolved",
  "resolved",
]);
export type DelayStatus = z.infer<typeof delayStatusSchema>;

export const standbyStatusSchema = z.enum([
  "waiting",
  "offered",
  "accepted",
  "expired",
  "declined",
  "cancelled",
  "placed",
]);
export type StandbyStatus = z.infer<typeof standbyStatusSchema>;

export const notificationStatusSchema = z.enum([
  "pending",
  "queued",
  "sent",
  "failed",
  "delivered",
]);
export type NotificationStatus = z.infer<typeof notificationStatusSchema>;

export const actorTypeSchema = z.enum(["patient", "admin", "system"]);
export type ActorType = z.infer<typeof actorTypeSchema>;
