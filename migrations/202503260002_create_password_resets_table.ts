import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("password_resets", (table) => {
    table.increments("id").primary();
    table
      .integer("user_id")
      .unsigned()
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");
    table.string("token", 255).notNullable();
    table.timestamp("expires_at").notNullable();
    table.boolean("used").defaultTo(false);
    table.timestamps(true, true);

    table.index("token");
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("password_resets");
}
