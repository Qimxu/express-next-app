import { db } from "../../core/utils/database";
import { hashPassword } from "../../core/utils/password";
import { BadRequestError, NotFoundError } from "../../core/exceptions";

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  role?: "admin" | "user";
  is_active?: boolean;
}

export interface FindAllOptions {
  page: number;
  limit: number;
  search?: string;
}

export class UsersService {
  async findAll(options: FindAllOptions) {
    const { page, limit, search } = options;
    const offset = (page - 1) * limit;

    let query = db("users").select(
      "id",
      "name",
      "email",
      "role",
      "is_active",
      "created_at",
      "updated_at",
    );

    if (search) {
      query = query.where((builder) => {
        builder
          .where("name", "like", `%${search}%`)
          .orWhere("email", "like", `%${search}%`);
      });
    }

    const [countResult, users] = await Promise.all([
      query.clone().count({ count: "*" }).first(),
      query.orderBy("created_at", "desc").limit(limit).offset(offset),
    ]);

    const total = parseInt((countResult?.count as string) || "0", 10);

    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: number) {
    const user = await db("users")
      .select(
        "id",
        "name",
        "email",
        "role",
        "is_active",
        "created_at",
        "updated_at",
      )
      .where({ id })
      .first();

    if (!user) {
      throw new NotFoundError("User not found");
    }

    return user;
  }

  async findByEmail(email: string) {
    return db("users")
      .select(
        "id",
        "name",
        "email",
        "role",
        "is_active",
        "created_at",
        "updated_at",
      )
      .where({ email })
      .first();
  }

  async create(data: CreateUserData) {
    // Check if email exists
    const existingUser = await db("users")
      .select("id")
      .where({ email: data.email })
      .first();

    if (existingUser) {
      throw new BadRequestError("Email already registered");
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const [userId] = await db("users").insert({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role || "user",
      is_active: true,
      created_at: new Date(),
      updated_at: new Date(),
    });

    return this.findById(userId);
  }

  async update(id: number, data: UpdateUserData) {
    // Check if user exists
    const existingUser = await db("users").select("id").where({ id }).first();
    if (!existingUser) {
      throw new NotFoundError("User not found");
    }

    // Check email uniqueness if updating email
    if (data.email) {
      const emailExists = await db("users")
        .select("id")
        .where({ email: data.email })
        .whereNot({ id })
        .first();

      if (emailExists) {
        throw new BadRequestError("Email already in use");
      }
    }

    // Update user
    await db("users")
      .where({ id })
      .update({
        ...data,
        updated_at: new Date(),
      });

    return this.findById(id);
  }

  async delete(id: number) {
    // Check if user exists
    const existingUser = await db("users").select("id").where({ id }).first();
    if (!existingUser) {
      throw new NotFoundError("User not found");
    }

    await db("users").where({ id }).delete();
  }
}
