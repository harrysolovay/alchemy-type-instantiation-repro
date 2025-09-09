import { defineConfig } from "drizzle-kit"

export default defineConfig({
  out: "./migrations",
  schema: "./tables.ts",
  dialect: "sqlite",
  driver: "durable-sqlite",
})
