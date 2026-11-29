export function twoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatCoordinates(latitude: number | null, longitude: number | null): string {
  if (latitude === null || longitude === null) {
    return "No coordinates";
  }
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}

// Reads "39.7730, -86.1765". Returns null when the text is not a real place.
export function parseCoordinates(text: string) {
  const parts = text.split(",");
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    return null;
  }
  const latitude = Number(parts[0]);
  const longitude = Number(parts[1]);
  if (!(Math.abs(latitude) <= 90) || !(Math.abs(longitude) <= 180)) {
    return null;
  }
  return { latitude, longitude };
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
}

// TODAY, YESTERDAY, a weekday for the last week, then "NOV 24".
export function formatScanDay(date: Date, now = new Date()): string {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysAgo = Math.round((today.getTime() - day.getTime()) / 86400000);

  if (daysAgo <= 0) return "TODAY";
  if (daysAgo === 1) return "YESTERDAY";
  if (daysAgo < 7) {
    return date.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  }
  return formatShortDate(date);
}
