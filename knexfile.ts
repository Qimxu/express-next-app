import { config } from "./src/core/config";

const baseConfig = {
  client: "mysql2",
  connection: {
    host: config.db.host,
    port: config.db.port,
    user: config.db.username,
    password: config.db.password,
    database: config.db.database,
  },
  pool: {
    min: config.db.pool.min,
    max: config.db.pool.max,
  },
  migrations: {
    directory: "./migrations",
    tableName: "knex_migrations",
  },
  seeds: {
    directory: "./seeds",
  },
};

export const knexConfig = {
  development: baseConfig,
  production: baseConfig,
  test: baseConfig,
};

export default knexConfig;
