import * as dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";
console.log(process.env.DATABASE_URL)
if (!process.env.DATABASE_URL) {
  throw new Error("Database URl not found");
}

export default defineConfig({
  out: "./src/drizzle",
  schema: "./src/lib/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  migrations: {
    table: "__drizzle_migration",
    schema: "public",
  },
  verbose: true,
  strict: true,
});
