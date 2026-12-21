import { StatCard } from "@/components/ui/StatCard";
import { formatCurrency } from "@/utils/moneyUtil";
import { formatPeriodRange } from "@/utils/timeUtil";

// The month's totals come from the dashboard, because the list only holds one page.
export function TransactionSummary({
  income,
  expenses,
  savingsTransfers = 0,
  year,
  month,
}) {
  const money = (amount, options) =>
    formatCurrency(amount, { decimals: "auto", ...options });

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard
        compact
        label="Income"
        tone="income"
        value={money(income, { signed: true })}
        caption={formatPeriodRange(year, month)}
      />
      <StatCard
        compact
        label="Expenses"
        tone="expense"
        value={money(-expenses)}
        caption="Excludes savings transfers"
      />
      <StatCard
        compact
        label="Savings transfers"
        value={money(-savingsTransfers)}
        caption="Moved to goals · not expenses"
      />
    </div>
  );
}
