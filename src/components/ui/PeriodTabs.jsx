const OPTIONS = [
  { value: "WEEKLY", label: "Weekly", enabled: true },
  { value: "MONTHLY", label: "Monthly", enabled: true },
  { value: "YEARLY", label: "Yearly", enabled: true },
];

export function PeriodTabs({ value = "MONTHLY", onChange }) {
  return (
    <div
      role="radiogroup"
      aria-label="Budget period"
      className="grid grid-cols-3 rounded-xl bg-primary/10 p-1"
    >
      {OPTIONS.map((option) => {
        const selected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={!option.enabled}
            title={option.enabled ? undefined : "Coming soon"}
            onClick={() => onChange?.(option.value)}
            className={`h-11 rounded-lg text-sm transition-colors ${
              selected
                ? "bg-surface font-semibold text-primary shadow-sm"
                : option.enabled
                  ? "cursor-pointer text-slate hover:text-ink"
                  : "cursor-not-allowed text-slate opacity-50"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
