import { HistoryPagination } from "./compornents/HistoryPagination";
import { HistorySearchForm } from "./compornents/HistorySearchForm";
import { HistoryTable } from "./compornents/HistoryTable";
import { getHistories } from "./libs/getHistories";

export type HomeProps = {
  searchParams: Promise<{
    logtime?: string | string[];
    location?: string | string[];
    productNumber?: string | string[];
    inquiry?: string | string[];
    sortBy?: string | string[];
    sortDirection?: string | string[];
  }>
}

export default async function Home({ searchParams }: HomeProps) {
  const { logtime, location, productNumber, inquiry, sortBy, sortDirection } = await searchParams;
  const normalizedSortBy = Array.isArray(sortBy) ? sortBy[0] : sortBy;
  const normalizedSortDirection = Array.isArray(sortDirection)
    ? sortDirection[0]
    : sortDirection;
  const products = await getHistories({
    logtime: Array.isArray(logtime) ? logtime[0] : logtime,
    location: Array.isArray(location) ? location[0] : location,
    productNumber: Array.isArray(productNumber) ? productNumber[0] : productNumber,
    inquiry: Array.isArray(inquiry) ? inquiry[0] : inquiry,
    sortBy: Array.isArray(sortBy) ? sortBy[0] : sortBy,
    sortDirection: Array.isArray(sortDirection) ? sortDirection[0] : sortDirection,
    pageSize: 1,
    pageIndex: 0
  });
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HistorySearchForm
        logtime={logtime}
        location={location}
        productNumber={productNumber}
        inquiry={inquiry}
        sortBy={normalizedSortBy}
        sortDirection={normalizedSortDirection}
      />
      <div>
        <HistoryTable historyList={products} />
      </div>
      <div>
        <HistoryPagination historyList={products} />
      </div>
    </div>
  );
}
