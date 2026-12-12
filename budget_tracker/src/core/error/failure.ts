// Mirrors core/error/failure.dart + fpdart Either from the Flutter app.
export type FailureKind = 'network' | 'cache' | 'validation';

export interface Failure {
  kind: FailureKind;
  message: string;
  cause?: unknown;
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: Failure };

export const ok = <T>(value: T): Result<T> => ({ ok: true, value });
export const fail = (kind: FailureKind, message: string, cause?: unknown): Result<never> => ({
  ok: false,
  error: { kind, message, cause },
});
