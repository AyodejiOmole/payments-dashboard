export function formatMoney(
  minorUnits: number,
  currency = "NGN",
  locale = "en-NG",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(minorUnits / 100)
}

export function formatCompactMoney(
  minorUnits: number,
  currency = "NGN",
  locale = "en-NG",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(minorUnits / 100)
}

export function formatNumber(value: number, locale = "en-NG", compact = false) {
  return new Intl.NumberFormat(locale, {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatPercent(value: number, locale = "en-NG") {
  return new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatDate(value: string | Date, locale = "en-NG") {
  const date = typeof value === "string" ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function formatDateTime(value: string | Date, locale = "en-NG") {
  const date = typeof value === "string" ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date)
}

export function maskAccount(acct: string) {
  return acct.length <= 4 ? acct : `\u2022\u2022\u2022\u2022${acct.slice(-4)}`
}
