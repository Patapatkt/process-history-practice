"use client";

import { Pagination } from "@heroui/react";
import { historyRow } from "../libs/getHistories";
import { useState } from "react";

type HistoryTableProps = {
	// searchParams: Promise<{
		historyList: historyRow[];
	// }>
}

export function HistoryPagination({
	historyList }: HistoryTableProps) {
	const [pageIndex, setPageIndex] = useState(0);
	const PAGE_SIZE = 1;
	const pageCount = Math.ceil(historyList.length / PAGE_SIZE);
	const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
	const start = historyList.length === 0 ? 0 : pageIndex * PAGE_SIZE + 1;
	const end = Math.min((pageIndex + 1) * PAGE_SIZE, historyList.length);
	return (
		<Pagination size="sm" >
			<Pagination.Summary>
				{
					historyList.length === 0
						? "該当する入出庫履歴はありません"
						: `全${historyList.length}件中${start} ～ ${end}件`
				}
			</Pagination.Summary>
			< Pagination.Content >
				<Pagination.Item>
					<Pagination.Previous
						isDisabled={pageIndex === 0}
						onPress={() => setPageIndex(pageIndex - 1)}
					>
						<Pagination.PreviousIcon />
						Prev
					</Pagination.Previous>
				</Pagination.Item>
				{
					pages.map((p) => (
						<Pagination.Item key={p} >
							<Pagination.Link
								isActive={p === pageIndex + 1}
								onPress={() => setPageIndex(p - 1)}
							>
								{p}
							</Pagination.Link>
						</Pagination.Item>
					))}
				<Pagination.Item>
					<Pagination.Next
						isDisabled={pageIndex === pageCount - 1}
						onPress={() => setPageIndex(pageIndex + 1)}
					>
						Next
						< Pagination.NextIcon />
					</Pagination.Next>
				</Pagination.Item>
			</Pagination.Content>
		</Pagination>
	);
}