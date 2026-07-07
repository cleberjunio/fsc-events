import {
  decimal,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core"

export const usersTable = pgTable("events", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  ticketPriceInCents: integer().notNull(),
  latitude: decimal({ precision: 10, scale: 9 }).notNull(),
  longitude: decimal({ precision: 10, scale: 9 }).notNull(),
  date: timestamp({ withTimezone: true }).notNull(),
})
