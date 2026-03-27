import crypto from "crypto";

/**
 * Generate a random token
 */
export function generateRandomToken(length: number = 32): string {
  return crypto.randomBytes(length).toString("hex");
}

/**
 * Generate a UUID
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Sanitize email address
 */
export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

/**
 * Parse pagination parameters
 */
export function parsePagination(
  page: number = 1,
  limit: number = 10,
): { offset: number; limit: number } {
  const validPage = Math.max(1, page);
  const validLimit = Math.min(100, Math.max(1, limit));
  return {
    offset: (validPage - 1) * validLimit,
    limit: validLimit,
  };
}

/**
 * Sleep for a given number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Parse duration string to seconds
 */
export function parseDurationToSeconds(duration: string): number {
  const unit = duration.slice(-1);
  const value = parseInt(duration.slice(0, -1), 10);

  switch (unit) {
    case "s":
      return value;
    case "m":
      return value * 60;
    case "h":
      return value * 60 * 60;
    case "d":
      return value * 24 * 60 * 60;
    default:
      return parseInt(duration, 10) || 3600;
  }
}
