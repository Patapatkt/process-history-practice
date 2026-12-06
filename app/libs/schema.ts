import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const histories = sqliteTable(
    "histories", {
    id: integer("id").primaryKey(),//識別のためのid
    logtime: text("logtime").notNull(),
    movementType: text("movementType").notNull(),
    location: text("location").notNull(),//棚番
    productNumber: text("productNumber").notNull(),//商品名
    inquiry: text("inquiry").notNull(),//仕様
    quantity: integer("quantity").notNull(),//入出庫時の数量
    memo: text("memo").notNull().default(""),//メモ(任意入力)
}
)