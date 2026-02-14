import { NA_KEYWORDS, EU_KEYWORDS } from "./constants";

export function classifyRegion(
  locationString: string | null | undefined
): "north-america" | "europe" | "other" {
  if (!locationString) return "other";

  const normalized = locationString.toLowerCase();

  // Check for "Remote" with region hints
  if (normalized.includes("remote")) {
    if (
      normalized.includes("us") ||
      normalized.includes("usa") ||
      normalized.includes("north america") ||
      normalized.includes("canada")
    ) {
      return "north-america";
    }
    if (
      normalized.includes("eu") ||
      normalized.includes("europe") ||
      normalized.includes("uk") ||
      normalized.includes("emea")
    ) {
      return "europe";
    }
  }

  // Check NA keywords
  for (const keyword of NA_KEYWORDS) {
    if (normalized.includes(keyword.toLowerCase())) {
      return "north-america";
    }
  }

  // Check EU keywords
  for (const keyword of EU_KEYWORDS) {
    if (normalized.includes(keyword.toLowerCase())) {
      return "europe";
    }
  }

  // US state abbreviation pattern (e.g., ", CA", ", NY")
  const stateAbbrevMatch = locationString.match(
    /,\s*(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/
  );
  if (stateAbbrevMatch) {
    return "north-america";
  }

  return "other";
}
