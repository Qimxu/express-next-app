import { db } from "../src/core/utils/database";

/**
 * Clean up test data from database
 */
export async function cleanupDatabase(): Promise<void> {
  // Clean up tables in reverse order of dependencies
  await db("password_resets").del();
  await db("users").del();
}

/**
 * Create a test user
 */
export async function createTestUser(data: {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}): Promise<number> {
  const hashedPassword =
    "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.VTtYA.qGZvKG6G"; // 'password123'

  const [id] = await db("users").insert({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: data.role || "user",
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  });

  return id;
}

/**
 * Generate test JWT token payload
 */
export function generateTestTokenPayload(
  userId: number,
  role: string = "user",
) {
  return {
    userId,
    email: `test${userId}@example.com`,
    role,
  };
}
