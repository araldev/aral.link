import { defineConfig, env } from "prisma/config";
import 'dotenv/config'

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("TURSO_DB_URL"),
    directUrl: env("DATABASE_URL")
  },
});
