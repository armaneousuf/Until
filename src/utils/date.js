export function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function today() {
  const now = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return now;
}

export function formatDate(dateStr) {
  const format = new Date(dateStr + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return format;
}

export function getDaysLeft(dateStr) {
  const midnight = new Date().setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  const remaining = Math.round((target - midnight) / (1000 * 60 * 60 * 24));
  return remaining;
}

export function getProgress(createdAt, targetDate) {
  const start = new Date(createdAt + "T00:00:00");
  const target = new Date(targetDate + "T00:00:00");
  const today = new Date().setHours(0, 0, 0, 0);
  let total = target - start;
  let elapsed = today - start;

  if (total <= 0) {
    return 100;
  }
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

export function getCountdown(targetDate, now) {
  const target = new Date(targetDate + "T00:00:00");
  const diff = target - now;
  if (diff <= 0) return null;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
  const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
  const s = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

  return `${d} ${d === 1 ? "day" : "days"} · ${h}h ${m}m ${s}s`;
}
