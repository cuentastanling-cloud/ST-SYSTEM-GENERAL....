// Vercel serverless proxy. Keep SPORTAPI_API_KEY in Vercel project environment variables.
const BASE = "https://sportapi.ai/api";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function validDate(value) {
  if (!DATE_RE.test(value || "")) return false;
  const d = new Date(value + "T00:00:00Z");
  return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === value;
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ success: false, error: "Método no permitido." });
  }
  const sport = String(req.query?.sport || "");
  const date = String(req.query?.date || "");
  const tz = String(req.query?.tz || "America/Santo_Domingo");
  if (!["football", "basketball"].includes(sport) || !validDate(date)) {
    return res.status(400).json({ success: false, error: "Parámetros inválidos. Usa sport=football|basketball y date=YYYY-MM-DD." });
  }
  if (!/^[A-Za-z_]+\/[A-Za-z_]+$/.test(tz)) {
    return res.status(400).json({ success: false, error: "Zona horaria inválida." });
  }
  const key = process.env.SPORTAPI_API_KEY;
  if (!key) {
    return res.status(503).json({ success: false, error: "Falta configurar SPORTAPI_API_KEY en el servidor. No introduzcas la clave en el navegador." });
  }
  const path = sport === "football"
    ? `/fixtures/date/${date}`
    : `/basketball/games/date/${date}?tz=${encodeURIComponent(tz)}`;
  try {
    const upstream = await fetch(BASE + path, {
      headers: { "X-Api-Key": key, "Accept": "application/json" },
      signal: AbortSignal.timeout(10000)
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const status = upstream.status === 429 ? 429 : upstream.status === 401 ? 502 : 502;
      return res.status(status).json({
        success: false,
        error: upstream.status === 429 ? "Límite de consultas del proveedor alcanzado." :
          upstream.status === 401 ? "La clave del proveedor no fue aceptada. Revisa la configuración." :
          "El proveedor deportivo no respondió correctamente.",
        providerStatus: upstream.status
      });
    }
    return res.status(200).json({
      success: true, sport, date, timezone: sport === "basketball" ? tz : "UTC",
      provider: "SportAPI", fetchedAt: new Date().toISOString(), payload
    });
  } catch (error) {
    return res.status(504).json({ success: false, error: "No fue posible consultar la fuente deportiva. Intenta más tarde." });
  }
}
