import { AuthService } from "../auth.service";
import { db } from "../../../core/utils/database";
import { redis } from "../../../core/utils/redis";
import { BadRequestError, UnauthorizedError } from "../../../core/exceptions";
import { createTestUser, cleanupDatabase } from "../../../../test/test-utils";

// Mock Redis
jest.mock("../../../core/utils/redis", () => ({
  redis: {
    isBlacklisted: jest.fn(),
    addToBlacklist: jest.fn(),
  },
}));

describe("AuthService", () => {
  let authService: AuthService;
  let testUserId: number;

  beforeAll(async () => {
    authService = new AuthService();
    await cleanupDatabase();
  });

  beforeEach(async () => {
    await cleanupDatabase();
  });

  afterAll(async () => {
    await cleanupDatabase();
    await db.destroy();
  });

  describe("register", () => {
    it("should register a new user successfully", async () => {
      const result = await authService.register(
        "Test User",
        "test@example.com",
        "password123",
      );

      expect(result).toHaveProperty("user");
      expect(result).toHaveProperty("accessToken");
      expect(result).toHaveProperty("refreshToken");
      expect(result.user.email).toBe("test@example.com");
      expect(result.user.name).toBe("Test User");
    });

    it("should throw error if email already exists", async () => {
      await createTestUser({
        name: "Existing User",
        email: "existing@example.com",
        password: "password123",
      });

      await expect(
        authService.register("New User", "existing@example.com", "password123"),
      ).rejects.toThrow(BadRequestError);
    });
  });

  describe("login", () => {
    beforeEach(async () => {
      testUserId = await createTestUser({
        name: "Login Test User",
        email: "login@example.com",
        password: "password123",
      });
    });

    it("should login with valid credentials", async () => {
      const result = await authService.login(
        "login@example.com",
        "password123",
      );

      expect(result).toHaveProperty("user");
      expect(result).toHaveProperty("accessToken");
      expect(result).toHaveProperty("refreshToken");
      expect(result.user.email).toBe("login@example.com");
    });

    it("should throw error with invalid email", async () => {
      await expect(
        authService.login("nonexistent@example.com", "password123"),
      ).rejects.toThrow(BadRequestError);
    });

    it("should throw error with invalid password", async () => {
      await expect(
        authService.login("login@example.com", "wrongpassword"),
      ).rejects.toThrow(BadRequestError);
    });

    it("should throw error if account is disabled", async () => {
      await db("users").where({ id: testUserId }).update({ is_active: false });

      await expect(
        authService.login("login@example.com", "password123"),
      ).rejects.toThrow(BadRequestError);
    });
  });

  describe("logout", () => {
    it("should add token to blacklist", async () => {
      (redis.addToBlacklist as jest.Mock).mockResolvedValue(undefined);

      await authService.logout("some-token");

      expect(redis.addToBlacklist).toHaveBeenCalledWith(
        "some-token",
        expect.any(Number),
      );
    });
  });

  describe("forgotPassword", () => {
    beforeEach(async () => {
      await createTestUser({
        name: "Forgot Password User",
        email: "forgot@example.com",
        password: "password123",
      });
    });

    it("should create password reset token", async () => {
      await authService.forgotPassword("forgot@example.com");

      const resetRecord = await db("password_resets")
        .where({ user_id: testUserId })
        .first();

      expect(resetRecord).toBeTruthy();
      expect(resetRecord.token).toBeTruthy();
      expect(resetRecord.used).toBe(false);
    });

    it("should not throw error if email does not exist", async () => {
      await expect(
        authService.forgotPassword("nonexistent@example.com"),
      ).resolves.toBeUndefined();
    });
  });
});
