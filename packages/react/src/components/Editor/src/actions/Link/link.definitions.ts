const SUPPORTED_URL_PROTOCOLS = new Set([
  "http:",
  "https:",
  "mailto:",
  "sms:",
  "tel:",
]);

export const BLOCKED_URL = "about:blank";

// The link button inserts a bare protocol for the user to complete. `new URL()`
// rejects it, so it has to be allowed explicitly.
const URL_PLACEHOLDERS = new Set(["http://", "https://"]);

// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/g;

// A colon found before any "/", "?" or "#" means the URL declares a scheme.
const EXPLICIT_SCHEME = /^[^/?#]*:/;

/**
 * Returns the URL, without control characters and surrounding whitespace, when
 * it is relative or uses a supported protocol. Otherwise returns "about:blank".
 */
export const sanitizeUrl = (url: string): string => {
  if (typeof url !== "string") return BLOCKED_URL;

  const cleanUrl = url.replace(CONTROL_CHARACTERS, "").trim();
  if (!cleanUrl) return BLOCKED_URL;

  if (!EXPLICIT_SCHEME.test(cleanUrl) || URL_PLACEHOLDERS.has(cleanUrl)) {
    return cleanUrl;
  }

  try {
    return SUPPORTED_URL_PROTOCOLS.has(new URL(cleanUrl).protocol)
      ? cleanUrl
      : BLOCKED_URL;
  } catch {
    return BLOCKED_URL;
  }
};

/**
 * Adds "noopener noreferrer" to the rel of links that open in a new tab.
 */
export const getSafeRel = (
  target: string | null | undefined,
  rel: string | null | undefined
): string | null => {
  if (target?.toLowerCase() !== "_blank") return rel ?? null;

  const tokens = new Set(rel?.split(/\s+/).filter(Boolean));
  tokens.add("noopener");
  tokens.add("noreferrer");
  return Array.from(tokens).join(" ");
};
