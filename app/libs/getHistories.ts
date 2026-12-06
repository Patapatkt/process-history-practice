import "server-only";
import { histories } from "./schema";
import { and, asc, desc, like } from "drizzle-orm";
import { drizzleDb } from "./db";

type HistoriesSearchParams = {
    logtime: string | undefined;
    location: string | undefined;
    productNumber: string | undefined;
    inquiry: string | undefined;
    sortBy: string | undefined;
    sortDirection: string | undefined;
    pageSize: number;
    pageIndex: number;
}

export type historyRow = typeof histories.$inferSelect

export async function getHistories(
    historyRow: HistoriesSearchParams
): Promise<historyRow[]> {
    const { logtime, location, productNumber, inquiry, sortBy, sortDirection, pageSize, pageIndex } = historyRow
    const result = await drizzleDb
        .select()
        .from(histories)
        .where(
            and(
                logtime ? like(histories.logtime, `%${logtime}%`) : undefined,
                location ? like(histories.location, `%${location}%`) : undefined,
                productNumber ? like(histories.productNumber, `%${productNumber}%`) : undefined,
                inquiry ? like(histories.inquiry, `%${inquiry}%`) : undefined,
            )
        )
        .orderBy((() => {
            const sortColumns = {
                id: histories.id,
                logtime: histories.logtime,
                movementType: histories.movementType,
                location: histories.location,
                productNumber: histories.productNumber,
                inquiry: histories.inquiry,
                quantity: histories.quantity,
                memo: histories.memo,
            } as const;
            const column = sortBy && sortBy in sortColumns
                ? sortColumns[sortBy as keyof typeof sortColumns]
                : histories.logtime;

            return sortDirection === "desc" ? desc(column) : asc(column);
        })())
        .limit(pageSize)
        .offset(pageIndex * pageSize)
        .all();
    return result;
}