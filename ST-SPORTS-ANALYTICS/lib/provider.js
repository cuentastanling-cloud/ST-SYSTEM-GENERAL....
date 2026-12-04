const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export function isValidDate(value) {
  if (!DATE_RE.test(value || "")) return false;
  const d = new Date(value + "T00:00:00Z");
  return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === value;
}
export function buildProviderPath(sport, date) {
  if (!["football", "basketball"].includes(sport)) throw new TypeError("Unsupported sport");
  if (!isValidDate(date)) throw new TypeError("Invalid date");
  return sport === "football"
    ? `/fixtures/date/${date}`
    : `/basketball/games/date/${date}?tz=America%2FSanto_Domingo`;
}
