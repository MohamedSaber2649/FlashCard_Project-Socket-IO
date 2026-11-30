import { defineRelations } from "drizzle-orm";
import { integer, pgTable, serial, timestamp, varchar, text } from "drizzle-orm/pg-core";
//create tables => users , collections , falshCards
export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 150 }).unique().notNull(),
    password_hash: varchar("password_hash", { length: 200 }).notNull(),
    created_at: timestamp("created_at").notNull().defaultNow()
})
export const collections = pgTable("collections", {
    id: serial("id").primaryKey(),
    user_id: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 100 }).notNull(),
    created_at: timestamp("created_at").notNull().defaultNow()
})
export const flashCards = pgTable("flashCards", {
    id: serial("id").primaryKey(),
    collection_id: integer("collection_id").notNull().references(() => collections.id, { onDelete: "cascade" }),
    front_text: varchar("front_text", { length: 300 }).notNull(),
    front_image_path: text("front_image_path"),
    back_text: varchar("back_text", { length: 300 }).notNull(),
    back_image_path: text("back_image_path"),
    created_at: timestamp("created_at").notNull().defaultNow(),
    updated_at: timestamp("updated_at").notNull().defaultNow()
})
export const relations = defineRelations({ users, collections, flashCards }, (r) => ({
    users: {
        collections: r.many.collections({
            from: r.users.id,
            to: r.collections.user_id
        })
    },
    collections: {
        flashCards: r.many.flashCards({
            from: r.collections.id,
            to: r.flashCards.collection_id
        })
    }
}))