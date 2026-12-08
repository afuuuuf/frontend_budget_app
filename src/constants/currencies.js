import currencyCodes from "currency-codes";

export const DEFAULT_CURRENCY = "MYR";

export const CURRENCIES = currencyCodes.data
  .filter(({ code }) => !code.startsWith("X"))
  .map(({ code, currency: name }) => ({
    value: code,
    label: `${code} · ${name}`,
  }));

export const CURRENCY_CODES = CURRENCIES.map(({ value }) => value);
