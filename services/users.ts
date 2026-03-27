import { http, PaginatedData, PaginationParams } from "@/lib/request";

export enum UserRole {
  USER = "user",
  ADMIN = "admin",
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive" | "suspended";
  created_at: string;
  updated_at: string;
}

export interface CreateUserParams {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export const usersApi = {
  getList: (params?: PaginationParams) =>
    http.get<PaginatedData<User>>(
      "/users",
      params as Record<string, string | number | undefined>,
    ),
  getOne: (id: number) => http.get<User>(`/users/${id}`),
  getProfile: () => http.get<User>("/users/profile"),
  create: (data: CreateUserParams) => http.post<User>("/users", data),
  update: (id: number, data: Partial<CreateUserParams>) =>
    http.patch<User>(`/users/${id}`, data),
  delete: (id: number) => http.delete<void>(`/users/${id}`),
};
