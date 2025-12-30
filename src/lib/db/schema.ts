import {
  pgTable,
  text,
  uuid,
  boolean,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const files = pgTable("files", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull(),
  path: text("path").notNull(),
  size: integer("size").notNull(),
  type: text("type").notNull(),

  fileUrl: text("file_url").notNull(),
  thumbnailUrl: text("thumbNailUrl"),

  userId: text("user_id").notNull(),
  parentId: uuid("parent_id"),

  isFolder: boolean("isFolder").default(false).notNull(),
  isStarred: boolean("isStarred").default(false).notNull(),
  isTrashed: boolean("isTrashed").default(false).notNull(),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export const FilesRelations = relations(files, ({ many, one }) => ({
  children: many(files),

  parent: one(files, { fields: [files.parentId], references: [files.id] }),
}));

export const File = typeof files.$inferSelect
export const NewFile = typeof files.$inferInsert