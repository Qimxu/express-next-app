import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { config } from "../config";

const JWT_SECRET = new TextEncoder().encode(config.jwt.secret);
const JWT_REFRESH_SECRET = new TextEncoder().encode(config.jwt.refreshSecret);

export interface TokenPayload {
  userId: number;
  email: string;
  role: string;
  type: "access" | "refresh";
}

export async function generateAccessToken(
  payload: Omit<TokenPayload, "type">,
): Promise<string> {
  return new SignJWT({ ...payload, type: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(config.jwt.expiresIn)
    .sign(JWT_SECRET);
}

export async function generateRefreshToken(
  payload: Omit<TokenPayload, "type">,
): Promise<string> {
  return new SignJWT({ ...payload, type: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(config.jwt.refreshExpiresIn)
    .sign(JWT_REFRESH_SECRET);
}

export async function verifyAccessToken(token: string): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, JWT_SECRET);

  if (payload.type !== "access") {
    throw new Error("Invalid token type");
  }

  return payload as unknown as TokenPayload;
}

export async function verifyRefreshToken(token: string): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, JWT_REFRESH_SECRET);

  if (payload.type !== "refresh") {
    throw new Error("Invalid token type");
  }

  return payload as unknown as TokenPayload;
}
