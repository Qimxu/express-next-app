import yaml from "js-yaml";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const env = process.env.NODE_ENV || "development";
const configPath = path.join(process.cwd(), "config", `app.config.${env}.yaml`);

// 生成安全的随机密钥
function generateSecureSecret(): string {
  return crypto.randomBytes(64).toString("hex");
}

// 检查密钥是否安全
function isSecureSecret(secret: string | undefined): boolean {
  if (!secret) return false;
  // 检查是否为默认密钥或太短
  const insecurePatterns = [
    "your-jwt-secret",
    "your-secret",
    "secret",
    "123456",
    "password",
    "admin",
    "default",
  ];
  const isInsecure = insecurePatterns.some((pattern) =>
    secret.toLowerCase().includes(pattern),
  );
  return !isInsecure && secret.length >= 32;
}

interface AppConfig {
  port: number;
  env: string;
  name: string;
}

interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  pool: {
    min: number;
    max: number;
  };
}

interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
}

interface JWTConfig {
  secret: string;
  refreshSecret: string;
  expiresIn: string;
  refreshExpiresIn: string;
}

interface ThrottleConfig {
  enabled: boolean;
  maxRequests: number;
  windowMs: number;
}

interface MailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
  from: string;
}

interface Config {
  app: AppConfig;
  db: DatabaseConfig;
  redis: RedisConfig;
  jwt: JWTConfig;
  throttle: ThrottleConfig;
  mail: MailConfig;
}

let config: Config;

try {
  const fileContents = fs.readFileSync(configPath, "utf8");
  config = yaml.load(fileContents) as Config;

  // Override with environment variables
  config.app.port = parseInt(process.env.PORT || String(config.app.port), 10);
  config.db.host = process.env.DB_HOST || config.db.host;
  config.db.port = parseInt(process.env.DB_PORT || String(config.db.port), 10);
  config.db.username = process.env.DB_USERNAME || config.db.username;
  config.db.password = process.env.DB_PASSWORD || config.db.password;
  config.db.database = process.env.DB_DATABASE || config.db.database;
  config.redis.host = process.env.REDIS_HOST || config.redis.host;
  config.redis.port = parseInt(
    process.env.REDIS_PORT || String(config.redis.port),
    10,
  );

  // JWT Secret 处理：优先环境变量，否则使用文件值，检查安全性
  const jwtSecret = process.env.JWT_SECRET || config.jwt.secret;
  const jwtRefreshSecret =
    process.env.JWT_REFRESH_SECRET || config.jwt.refreshSecret;

  // 在生产环境中强制使用安全的密钥
  if (env === "production") {
    if (!isSecureSecret(jwtSecret)) {
      console.error(
        "ERROR: JWT_SECRET is not secure or not set in production environment.",
      );
      console.error(
        "Please set a strong JWT_SECRET environment variable (at least 32 characters).",
      );
      process.exit(1);
    }
    if (!isSecureSecret(jwtRefreshSecret)) {
      console.error(
        "ERROR: JWT_REFRESH_SECRET is not secure or not set in production environment.",
      );
      console.error(
        "Please set a strong JWT_REFRESH_SECRET environment variable (at least 32 characters).",
      );
      process.exit(1);
    }
  }

  // 如果密钥不安全，生成新的（仅用于开发环境）
  config.jwt.secret = isSecureSecret(jwtSecret)
    ? jwtSecret
    : generateSecureSecret();
  config.jwt.refreshSecret = isSecureSecret(jwtRefreshSecret)
    ? jwtRefreshSecret
    : generateSecureSecret();

  // 在非生产环境警告使用生成的密钥
  if (
    env !== "production" &&
    (!isSecureSecret(jwtSecret) || !isSecureSecret(jwtRefreshSecret))
  ) {
    console.warn(
      "WARNING: Using auto-generated JWT secrets. Set JWT_SECRET and JWT_REFRESH_SECRET for persistence.",
    );
  }
} catch (error) {
  console.error("Failed to load config:", error);
  process.exit(1);
}

export { config };
