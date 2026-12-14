/**
 * Is the live data actually there? The /live page only gets linked once this says yes.
 *
 * It asks the sources the default Weather & storms tab opens with, using the smallest
 * request each one answers, and checks the answers hold real data, not just a 200.
 * (Wikipedia's stream and the data center snapshot handle their own failures in place.)
 * The answer is kept for the browser tab's session so every page doesn't ask again.
 */

const KEY = 'live-health';
const FRESH_MS = 10 * 60_000;
const TIMEOUT_MS = 6_000;
// A fixed point (Kansas City) so the check never depends on the visitor's location.
const AT = 'latitude=39.1&longitude=-94.58';

type Saved = { ok: boolean; at: number };

const days = (offset: number) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

async function json(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

const hasDays = (r: { daily?: { time?: unknown[]; temperature_2m_max?: unknown[] } }) =>
  Array.isArray(r.daily?.time) && r.daily.time.length > 0 && Array.isArray(r.daily?.temperature_2m_max);

const CHECKS: (() => Promise<boolean>)[] = [
  async () => hasDays(await json(`https://api.open-meteo.com/v1/forecast?${AT}&daily=temperature_2m_max&forecast_days=1&timezone=auto`)),
  async () => hasDays(await json(`https://archive-api.open-meteo.com/v1/archive?${AT}&daily=temperature_2m_max&start_date=${days(-30)}&end_date=${days(-29)}&timezone=auto`)),
  async () => typeof (await json('https://api.weather.gov/alerts/active/count')).total === 'number',
];

/** The last answer, if it's recent enough to trust; null means ask again. */
export function savedHealth(): boolean | null {
  try {
    const s: Saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    return s && Date.now() - s.at < FRESH_MS ? s.ok : null;
  } catch {
    return null;
  }
}

let running: Promise<boolean> | null = null;

export function checkLive(): Promise<boolean> {
  const saved = savedHealth();
  if (saved !== null) return Promise.resolve(saved);
  running ??= Promise.all(CHECKS.map((c) => c().catch(() => false))).then((results) => {
    const ok = results.every(Boolean);
    try { sessionStorage.setItem(KEY, JSON.stringify({ ok, at: Date.now() } satisfies Saved)); } catch { /* Storage blocked: just don't remember. */ }
    running = null;
    return ok;
  });
  return running;
}
