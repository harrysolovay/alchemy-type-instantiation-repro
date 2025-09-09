import { sqliteTable, text } from "drizzle-orm/sqlite-core"

export const messages = sqliteTable("messages", {
  id: text().primaryKey().$defaultFn(() => crypto.randomUUID()),
  chatroom: text().notNull(),
  message: text().notNull(),
})
