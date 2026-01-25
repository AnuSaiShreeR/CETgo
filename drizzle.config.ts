import type { Config } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

export default {
  schema: "./shared/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql", // ✅ This is required
  dbCredentials: {
    // Using `url` instead of `connectionString`
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
