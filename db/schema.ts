import { pgTable, text, integer } from "drizzle-orm/pg-core";

// Staff/faculty appreciation notes posted by students.
// Mirrors the original SQLite definition: anonymous/approved are 0/1 flags, date is stored as text.
export const appreciations = pgTable("appreciations", {
  id: text().primaryKey(),
  recipientName: text("recipient_name").notNull(),
  department: text().notNull(),
  category: text().notNull(),
  message: text().notNull(),
  student: text().notNull(),
  prn: text().notNull(),
  email: text().notNull(),
  anonymous: integer().default(0),
  approved: integer().default(0),
  likes: integer().default(0),
  date: text().notNull(),
});
