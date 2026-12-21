import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { ROUTES } from "@/constants/routes";
import { DEFAULT_FILTERS, PAGE_SIZE } from "@/constants/transactions";
import { useTransactions } from "@/hooks/transactions/useTransactions";
import { useDashboard } from "@/hooks/dashboard/useDashboard";
import { useDebouncedValue } from "@/hooks/shared/useDebouncedValue";
import { useSelectedMonth } from "@/hooks/shared/useSelectedMonth";
import { getErrorMessage } from "@/utils/errorMessageUtil";
import { formatMonthName, formatPeriodRange } from "@/utils/timeUtil";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { Skeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/layout/PageHeader";
import { MonthPicker } from "@/components/dashboard/MonthPicker";
import { TransactionSummary } from "@/components/transactions/TransactionSummary";
import { TransactionFilters } from "@/components/transactions/TransactionFilters";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { TransactionListFooter } from "@/components/transactions/TransactionListFooter";

export default function TransactionsPage() {
  const { year, month, monthValue, setMonthValue } = useSelectedMonth();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(0);

  // Typing waits a moment before it asks the server.
  const search = useDebouncedValue(filters.search.trim(), 300);

  const { data, isPending, isError, error, refetch } = useTransactions({
    year,
    month,
    flow: filters.flow,
    category: filters.category,
    q: search,
    page,
  });

  // The month's totals are the dashboard's numbers, since the list only holds one page.
  const { data: summary } = useDashboard({ year, month });

  const hasFilters = Boolean(
    filters.search.trim() || filters.category || filters.flow,
  );

  // Deleting the last row of the last page leaves `page` past the end: step back.
  const lastPage = data
    ? Math.max(0, Math.ceil(data.total / PAGE_SIZE) - 1)
    : 0;
  useEffect(() => {
    if (page > lastPage) setPage(lastPage);
  }, [page, lastPage]);

  const updateFilters = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(0);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(0);
  };

  const changeMonth = (value) => {
    setMonthValue(value);
    setPage(0);
  };

  const monthIsEmpty = data && data.total === 0 && !hasFilters;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Every little move, in one place"
      >
        <MonthPicker year={year} month={month} onChange={changeMonth} />
        <LinkButton to={ROUTES.transactionNew} icon={FiPlus}>
          Add transaction
        </LinkButton>
      </PageHeader>

      {isPending && (
        <div
          role="status"
          aria-label="Loading your transactions"
          className="space-y-6"
        >
          <Skeleton className="h-[131px]" />
          <Skeleton className="h-[560px]" />
        </div>
      )}

      {isError && (
        <Card role="alert" className="text-center">
          <p className="text-ink">
            {getErrorMessage(error, "We couldn't load your transactions.")}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-xl border border-mist px-4 py-2 text-sm font-medium text-primary hover:bg-ivory"
          >
            Try again
          </button>
        </Card>
      )}

      {monthIsEmpty && (
        <Card className="text-center">
          <h2 className="text-xl font-medium text-ink">
            No transactions in {formatMonthName(year, month)} yet
          </h2>
          <p className="mt-2 text-slate">
            Add an expense or income and it will show up here.
          </p>
          <LinkButton to={ROUTES.transactionNew} icon={FiPlus} className="mt-5">
            Add transaction
          </LinkButton>
        </Card>
      )}

      {data && !monthIsEmpty && (
        <>
          {summary && (
            <TransactionSummary
              income={summary.income}
              expenses={summary.expenses}
              savingsTransfers={summary.savingsTransfers}
              year={year}
              month={month}
            />
          )}

          <section className="overflow-hidden rounded-2xl border border-mist bg-surface">
            <TransactionFilters filters={filters} onChange={updateFilters} />

            {data.items.length > 0 ? (
              <TransactionTable
                transactions={data.items}
                monthValue={monthValue}
              />
            ) : (
              <div className="border-t border-mist px-6 py-12 text-center">
                <p className="text-ink">No transactions match your filters.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-3 text-sm font-semibold text-primary hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            <TransactionListFooter
              page={page}
              size={PAGE_SIZE}
              total={data.total}
              onPageChange={setPage}
              periodLabel={`${formatPeriodRange(year, month)}, ${year}`}
              savingsTransfers={summary?.savingsTransfers ?? 0}
            />
          </section>
        </>
      )}
    </div>
  );
}
