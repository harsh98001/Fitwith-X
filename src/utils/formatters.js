export function numberValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function clamp(value, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value));
}

export function formatDate(dateString) {
  if (!dateString) return "--";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      weekday: "short",
    }).format(new Date(`${dateString}T00:00:00`));
  } catch {
    return dateString;
  }
}

export function formatShortDate(dateString) {
  if (!dateString) return "--";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
    }).format(new Date(`${dateString}T00:00:00`));
  } catch {
    return dateString;
  }
}

export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "FX";
}
