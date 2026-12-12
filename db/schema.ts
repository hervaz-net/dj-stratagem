import {sqliteTable,text} from "drizzle-orm/sqlite-core";
export const records=sqliteTable("records",{id:text("id").primaryKey(),owner:text("owner").notNull(),body:text("body").notNull()})
export const firms=sqliteTable("firms",{id:text("id").primaryKey(),owner:text("owner").notNull(),name:text("name").notNull(),role:text("role").notNull()})
export const jobs=sqliteTable("jobs",{id:text("id").primaryKey(),buyer:text("buyer").notNull(),target:text("target").notNull(),title:text("title").notNull(),city:text("city").notNull(),trade:text("trade").notNull(),due:text("due").notNull(),scope:text("scope").notNull(),winner:text("winner")})
export const offers=sqliteTable("offers",{id:text("id").primaryKey(),job:text("job").notNull(),vendor:text("vendor").notNull(),price:text("price").notNull(),terms:text("terms").notNull(),stage:text("stage").notNull(),delivery:text("delivery"),invoice:text("invoice"),receipt:text("receipt")})
export const events=sqliteTable("events",{id:text("id").primaryKey(),job:text("job").notNull(),vendor:text("vendor").notNull(),author:text("author").notNull(),body:text("body").notNull(),kind:text("kind").notNull(),at:text("at").notNull()})
export const customers=sqliteTable("customers",{owner:text("owner").primaryKey(),customer:text("customer").notNull()})
