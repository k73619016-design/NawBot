export type Ok<T> = { readonly ok: true; readonly value: T };

export type Err<E extends DomainError = DomainError> = {
  readonly ok: false;
  readonly error: E;
};

export type Result<T, E extends DomainError = DomainError> = Ok<T> | Err<E>;

export type DomainErrorKind =
  | "validation"
  | "conflict"
  | "expiry"
  | "authorization"
  | "delivery"
  | "internal";

export type DomainError = {
  readonly kind: DomainErrorKind;
  readonly code: string;
  readonly message: string;
  readonly details?: Readonly<Record<string, unknown>>;
};

export function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}

export function err<E extends DomainError>(error: E): Err<E> {
  return { ok: false, error };
}

export function isOk<T, E extends DomainError>(
  result: Result<T, E>,
): result is Ok<T> {
  return result.ok;
}

export function isErr<T, E extends DomainError>(
  result: Result<T, E>,
): result is Err<E> {
  return !result.ok;
}

function createDomainError(
  kind: DomainErrorKind,
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  if (details === undefined) {
    return { kind, code, message };
  }

  return { kind, code, message, details };
}

export function validationError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("validation", code, message, details);
}

export function conflictError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("conflict", code, message, details);
}

export function expiryError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("expiry", code, message, details);
}

export function authorizationError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("authorization", code, message, details);
}

export function deliveryError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("delivery", code, message, details);
}

export function internalError(
  code: string,
  message: string,
  details?: Readonly<Record<string, unknown>>,
): DomainError {
  return createDomainError("internal", code, message, details);
}
