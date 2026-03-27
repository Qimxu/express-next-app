import { UsersService } from "../users.service";
import { db } from "../../../core/utils/database";
import { BadRequestError, NotFoundError } from "../../../core/exceptions";
import { createTestUser, cleanupDatabase } from "../../../../test/test-utils";

describe("UsersService", () => {
  let usersService: UsersService;

  beforeAll(async () => {
    usersService = new UsersService();
    await cleanupDatabase();
  });

  beforeEach(async () => {
    await cleanupDatabase();
  });

  afterAll(async () => {
    await cleanupDatabase();
    await db.destroy();
  });

  describe("findAll", () => {
    beforeEach(async () => {
      // Create test users
      for (let i = 0; i < 5; i++) {
        await createTestUser({
          name: `User ${i}`,
          email: `user${i}@example.com`,
          password: "password123",
        });
      }
    });

    it("should return paginated users", async () => {
      const result = await usersService.findAll({ page: 1, limit: 3 });

      expect(result.data).toHaveLength(3);
      expect(result.pagination).toMatchObject({
        page: 1,
        limit: 3,
        total: 5,
        totalPages: 2,
      });
    });

    it("should search users by name", async () => {
      const result = await usersService.findAll({
        page: 1,
        limit: 10,
        search: "User 1",
      });

      expect(result.data.length).toBeGreaterThan(0);
      expect(result.data[0].name).toContain("User 1");
    });
  });

  describe("findById", () => {
    it("should find user by id", async () => {
      const userId = await createTestUser({
        name: "Find User",
        email: "find@example.com",
        password: "password123",
      });

      const user = await usersService.findById(userId);

      expect(user).toBeTruthy();
      expect(user.id).toBe(userId);
      expect(user.name).toBe("Find User");
    });

    it("should throw NotFoundError if user not found", async () => {
      await expect(usersService.findById(99999)).rejects.toThrow(NotFoundError);
    });
  });

  describe("create", () => {
    it("should create a new user", async () => {
      const user = await usersService.create({
        name: "New User",
        email: "new@example.com",
        password: "password123",
        role: "user",
      });

      expect(user).toBeTruthy();
      expect(user.email).toBe("new@example.com");
      expect(user.name).toBe("New User");
    });

    it("should throw error if email already exists", async () => {
      await createTestUser({
        name: "Existing User",
        email: "duplicate@example.com",
        password: "password123",
      });

      await expect(
        usersService.create({
          name: "New User",
          email: "duplicate@example.com",
          password: "password123",
        }),
      ).rejects.toThrow(BadRequestError);
    });
  });

  describe("update", () => {
    let userId: number;

    beforeEach(async () => {
      userId = await createTestUser({
        name: "Update User",
        email: "update@example.com",
        password: "password123",
      });
    });

    it("should update user", async () => {
      const updated = await usersService.update(userId, {
        name: "Updated Name",
      });

      expect(updated.name).toBe("Updated Name");
    });

    it("should throw error if updating to existing email", async () => {
      await createTestUser({
        name: "Other User",
        email: "other@example.com",
        password: "password123",
      });

      await expect(
        usersService.update(userId, { email: "other@example.com" }),
      ).rejects.toThrow(BadRequestError);
    });

    it("should throw NotFoundError if user not found", async () => {
      await expect(
        usersService.update(99999, { name: "Test" }),
      ).rejects.toThrow(NotFoundError);
    });
  });

  describe("delete", () => {
    it("should delete user", async () => {
      const userId = await createTestUser({
        name: "Delete User",
        email: "delete@example.com",
        password: "password123",
      });

      await usersService.delete(userId);

      const user = await db("users").where({ id: userId }).first();
      expect(user).toBeUndefined();
    });

    it("should throw NotFoundError if user not found", async () => {
      await expect(usersService.delete(99999)).rejects.toThrow(NotFoundError);
    });
  });
});
