import { isAxiosError } from 'axios';

/** The `message` of whatever was thrown (Error, Supabase StorageError, ...), or the fallback. */
export function errorMessage(e: unknown, fallback: string): string {
  if (typeof e === 'object' && e !== null && 'message' in e && typeof e.message === 'string') {
    return e.message;
  }
  return fallback;
}

/**
 * The API's own explanation for a failed request. Nest validation errors send
 * `message` as a list of strings, everything else as one string.
 */
export function apiErrorMessage(err: unknown, fallback: string): string {
  const msg: unknown = isAxiosError(err) ? (err.response?.data as { message?: unknown } | undefined)?.message : undefined;
  if (Array.isArray(msg)) return msg.join(', ');
  return typeof msg === 'string' ? msg : fallback;
}
