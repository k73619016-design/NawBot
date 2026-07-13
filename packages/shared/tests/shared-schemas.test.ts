import { describe, expect, expectTypeOf, it } from "vitest";

import {
  appointmentStatusSchema,
  auditIdSchema,
  authorizationError,
  channelTypeSchema,
  clinicIdSchema,
  conflictError,
  deliveryError,
  doctorIdSchema,
  expiryError,
  holdStatusSchema,
  internalError,
  isErr,
  isOk,
  parseBoundary,
  parseClinicId,
  slotStatusSchema,
  systemIdSchemas,
  type ClinicId,
  type DoctorId,
  validationError,
} from "../src/index.js";

const VALID_UUID = "550e8400-e29b-41d4-a716-446655440000";

describe("branded IDs", () => {
  it("parses a valid UUID into the correct branded type", () => {
    const result = parseBoundary(clinicIdSchema, VALID_UUID);

    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value).toBe(VALID_UUID);
    }
  });

  it("rejects invalid ID strings with a validation error", () => {
    const invalidValues = ["", "not-a-uuid", "12345"];

    for (const value of invalidValues) {
      const result = parseBoundary(clinicIdSchema, value);

      expect(isErr(result)).toBe(true);
      if (isErr(result)) {
        expect(result.error.kind).toBe("validation");
        expect(result.error.code).toBe("boundary_validation_failed");
      }
    }
  });

  it("rejects cross-type assignment at compile time", () => {
    expectTypeOf<ClinicId>().not.toEqualTypeOf<DoctorId>();
  });

  it("exposes all system ID schemas for generic coverage", () => {
    const schemaKeys = Object.keys(systemIdSchemas);

    expect(schemaKeys).toEqual([
      "clinic",
      "doctor",
      "patient",
      "channel",
      "slot",
      "hold",
      "booking",
      "delay",
      "standby",
      "notification",
      "audit",
    ]);

    for (const schema of Object.values(systemIdSchemas)) {
      const result = parseBoundary(schema, VALID_UUID);
      expect(isOk(result)).toBe(true);
    }
  });

  it("parses clinic IDs through the dedicated helper", () => {
    const result = parseClinicId(VALID_UUID);

    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value).toBe(VALID_UUID);
    }
  });

  it("rejects invalid clinic IDs through the dedicated helper", () => {
    const result = parseClinicId("invalid");

    expect(isErr(result)).toBe(true);
    if (isErr(result)) {
      expect(result.error.message).toBe("Invalid clinicId");
    }
  });
});

describe("status enums", () => {
  it("accepts every documented channel type literal", () => {
    const values = ["whatsapp", "telegram", "test"] as const;

    for (const value of values) {
      const result = parseBoundary(channelTypeSchema, value);
      expect(isOk(result)).toBe(true);
      if (isOk(result)) {
        expect(result.value).toBe(value);
      }
    }
  });

  it("accepts every documented appointment status literal", () => {
    const values = [
      "pending_verification",
      "held",
      "confirmed",
      "delayed",
      "shifted",
      "cancelled",
      "completed",
      "missed",
      "standby_reassigned",
    ] as const;

    for (const value of values) {
      const result = parseBoundary(appointmentStatusSchema, value);
      expect(isOk(result)).toBe(true);
    }
  });

  it("accepts slot status transition path values", () => {
    const transitionValues = [
      "available",
      "held",
      "booked",
      "blocked",
      "shifted",
      "cancelled",
      "completed",
      "missed",
    ] as const;

    for (const value of transitionValues) {
      const result = parseBoundary(slotStatusSchema, value);
      expect(isOk(result)).toBe(true);
    }
  });

  it("accepts every documented hold status literal", () => {
    const values = ["active", "confirmed", "expired", "released"] as const;

    for (const value of values) {
      const result = parseBoundary(holdStatusSchema, value);
      expect(isOk(result)).toBe(true);
    }
  });

  it("rejects unknown enum values with a validation error", () => {
    const result = parseBoundary(channelTypeSchema, "sms");

    expect(isErr(result)).toBe(true);
    if (isErr(result)) {
      expect(result.error.kind).toBe("validation");
      expect(result.error.details?.["issues"]).toBeDefined();
    }
  });
});

describe("validation helpers and domain errors", () => {
  it("returns Ok with parsed data on success", () => {
    const result = parseBoundary(auditIdSchema, VALID_UUID, "auditId");

    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value).toBe(VALID_UUID);
    }
  });

  it("returns Err with validation issues on Zod failure", () => {
    const result = parseBoundary(doctorIdSchema, 42, "doctorId");

    expect(isErr(result)).toBe(true);
    if (isErr(result)) {
      expect(result.error.kind).toBe("validation");
      expect(result.error.message).toBe("Invalid doctorId");
      expect(Array.isArray(result.error.details?.["issues"])).toBe(true);
    }
  });

  it("produces the correct kind discriminator for each domain error factory", () => {
    expect(validationError("validation_code", "validation message").kind).toBe(
      "validation",
    );
    expect(conflictError("conflict_code", "conflict message").kind).toBe(
      "conflict",
    );
    expect(expiryError("expiry_code", "expiry message").kind).toBe("expiry");
    expect(
      authorizationError("authorization_code", "authorization message").kind,
    ).toBe("authorization");
    expect(deliveryError("delivery_code", "delivery message").kind).toBe(
      "delivery",
    );
    expect(internalError("internal_code", "internal message").kind).toBe(
      "internal",
    );
  });

  it("omits details when factories are called without them", () => {
    const error = validationError("code", "message");

    expect(error.details).toBeUndefined();
  });

  it("includes details when factories are called with them", () => {
    const error = internalError("db_error", "Database unavailable", {
      cause: "connection_timeout",
    });

    expect(error.details).toEqual({ cause: "connection_timeout" });
  });
});
