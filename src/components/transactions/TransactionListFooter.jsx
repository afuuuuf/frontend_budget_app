import { formatCurrency } from "@/utils/moneyUtil";

const pagerButton =
  "rounded-lg border border-mist px-3 py-1.5 text-[13px] font-medium text-primary hover:bg-ivory disabled:cursor-not-allowed disabled:text-slate/50 disabled:hover:bg-transparent";

// `page` starts at 0. `total` counts every match on the server, not just this page.
export function TransactionListFooter({
  page,
  size,
  total,
  onPageChange,
  periodLabel,
  savingsTransfers = 0,
}) {
  const first = page * size + 1;
  const last = Math.min((page + 1) * size, total);
  const lastPage = Math.max(0, Math.ceil(total / size) - 1);

  return (
    <div className="flex flex-col gap-3 border-t border-mist px-6 py-4 text-[13px] text-slate sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p>
          {total === 0
            ? "No entries"
            : `Showing ${first}–${last} of ${total} ${total === 1 ? "entry" : "entries"}`}{" "}
          · {periodLabel}
        </p>
        {savingsTransfers > 0 && (
          <p>
            {formatCurrency(savingsTransfers, { decimals: "auto" })} transferred
            to savings, excluded from expenses.
          </p>
        )}
      </div>

      {lastPage > 0 && (
        <nav aria-label="Transactions pages" className="flex items-center gap-2">
          <button
            type="button"
            className={pagerButton}
            disabled={page === 0}
            onClick={() => onPageChange(page - 1)}
          >
            Previous
          </button>
          <span aria-live="polite">
            Page {page + 1} of {lastPage + 1}
          </span>
          <button
            type="button"
            className={pagerButton}
            disabled={page >= lastPage}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
