import { db } from "../../core/utils/database";
import { redis } from "../../core/utils/redis";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../core/utils/jwt";
import { hashPassword, comparePassword } from "../../core/utils/password";
import { BadRequestError, UnauthorizedError } from "../../core/exceptions";
import crypto from "crypto";

export interface LoginResult {
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  async login(email: string, password: string): Promise<LoginResult> {
    // Find user
    const user = await db("users")
      .select("id", "name", "email", "password", "role", "is_active")
      .where({ email })
      .first();

    if (!user) {
      throw new BadRequestError("Invalid email or password");
    }

    if (!user.is_active) {
      throw new BadRequestError("Account is disabled");
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestError("Invalid email or password");
    }

    // Generate tokens
    const accessToken = await generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = await generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<LoginResult> {
    // Check if email exists
    const existingUser = await db("users")
      .select("id")
      .where({ email })
      .first();

    if (existingUser) {
      throw new BadRequestError("Email already registered");
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const [userId] = await db("users").insert({
      name,
      email,
      password: hashedPassword,
      role: "user",
      is_active: true,
      created_at: new Date(),
      updated_at: new Date(),
    });

    // Get created user
    const user = await db("users")
      .select("id", "name", "email", "role")
      .where({ id: userId })
      .first();

    // Generate tokens
    const accessToken = await generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = await generateRefreshToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = await verifyRefreshToken(refreshToken);

      // Check if token is blacklisted
      const isBlacklisted = await redis.isBlacklisted(refreshToken);
      if (isBlacklisted) {
        throw new UnauthorizedError("Token has been revoked");
      }

      // Check if user still exists and is active
      const user = await db("users")
        .select("id", "email", "role", "is_active")
        .where({ id: payload.userId })
        .first();

      if (!user || !user.is_active) {
        throw new UnauthorizedError("User not found or inactive");
      }

      // Generate new tokens
      const newAccessToken = await generateAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      const newRefreshToken = await generateRefreshToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Blacklist old refresh token
      const decoded = await verifyRefreshToken(refreshToken);
      const exp = (decoded as unknown as { exp: number }).exp;
      const ttl = Math.floor((exp * 1000 - Date.now()) / 1000);
      if (ttl > 0) {
        await redis.addToBlacklist(refreshToken, ttl);
      }

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      };
    } catch (error) {
      throw new UnauthorizedError("Invalid refresh token");
    }
  }

  async logout(token: string): Promise<void> {
    try {
      // Blacklist the token
      // Note: Ideally we should decode to get expiration, for now use default 24h
      await redis.addToBlacklist(token, 24 * 60 * 60);
    } catch {
      // Silently fail
    }
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await db("users").select("id").where({ email }).first();

    if (!user) {
      // Don't expose whether email exists
      return;
    }

    // Generate reset token using cryptographically secure method
    const token = crypto.randomBytes(32).toString("base64url");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await db("password_resets").insert({
      user_id: user.id,
      token,
      expires_at: expiresAt,
      used: false,
      created_at: new Date(),
    });

    // TODO: Send email with reset link
    // In development, you may log to a secure audit log only
    // DO NOT log sensitive tokens to console in production
    if (process.env.NODE_ENV === "development") {
      console.log(`[DEV ONLY] Password reset token sent to ${email}`);
    }
  }

  async verifyResetToken(token: string): Promise<boolean> {
    const resetRecord = await db("password_resets")
      .select("id", "expires_at", "used")
      .where({ token })
      .first();

    if (!resetRecord) {
      return false;
    }

    if (resetRecord.used) {
      return false;
    }

    if (new Date(resetRecord.expires_at) < new Date()) {
      return false;
    }

    return true;
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await db.transaction(async (trx) => {
      const resetRecord = await trx("password_resets")
        .select("id", "user_id", "expires_at", "used")
        .where({ token })
        .forUpdate() // Lock the row to prevent race conditions
        .first();

      if (!resetRecord) {
        throw new BadRequestError("Invalid or expired reset token");
      }

      if (resetRecord.used) {
        throw new BadRequestError("Reset token has already been used");
      }

      if (new Date(resetRecord.expires_at) < new Date()) {
        throw new BadRequestError("Reset token has expired");
      }

      // Hash new password
      const hashedPassword = await hashPassword(newPassword);

      // Update password
      await trx("users").where({ id: resetRecord.user_id }).update({
        password: hashedPassword,
        updated_at: new Date(),
      });

      // Mark current token as used
      await trx("password_resets")
        .where({ id: resetRecord.id })
        .update({ used: true });

      // Delete all other unused reset tokens for this user (security measure)
      await trx("password_resets")
        .where({ user_id: resetRecord.user_id })
        .where("id", "!=", resetRecord.id)
        .where("used", false)
        .delete();
    });
  }
}
