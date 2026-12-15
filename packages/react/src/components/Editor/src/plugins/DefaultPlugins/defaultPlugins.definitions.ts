import { createLinkMatcherWithRegExp } from "@lexical/react/LexicalAutoLinkPlugin";

import { BLOCKED_URL, sanitizeUrl } from "../../actions/Link/link.definitions";

// Each pattern must match the whole URL: text that only contains a URL is not one.
const VALID_URL_PATTERNS = [
  // Placeholder inserted by the link button.
  /^https?:\/\/$/i,
  /^https?:\/\/[^\s/?#]\S*$/i,
  /^(?:mailto|sms|tel):\S.*$/i,
  /^www\.[^\s/?#:]+(?:[/?#]\S*)?$/i,
  // Email address without "mailto:".
  /^[^\s@/?#:]+@[^\s@/?#:.]+(?:\.[^\s@/?#:.]+)+$/,
  // Relative URLs.
  /^(?:\/|\.{1,2}\/|[?#])\S*$/,
];

export function validateUrl(url: string): boolean {
  const safeUrl = sanitizeUrl(url);
  if (safeUrl === BLOCKED_URL) return false;
  return VALID_URL_PATTERNS.some((pattern) => pattern.test(safeUrl));
}

const URL_REGEX =
  /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/;

const EMAIL_REGEX =
  /(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/;

// `createLinkMatcherWithRegExp` hands the transformer the whole text being
// searched, so the URL has to be built from the match itself. The result must
// also be left unchanged by `sanitizeUrl`: otherwise the AutoLink plugin and the
// link sanitizer would keep overwriting each other.
const createSafeLinkMatcher = (
  regExp: RegExp,
  toUrl: (match: string) => string
) => {
  const matcher = createLinkMatcherWithRegExp(regExp);
  return (text: string) => {
    const match = matcher(text);
    return match && { ...match, url: sanitizeUrl(toUrl(match.text)) };
  };
};

// "www.host:8080" reads as a URL with the "www.host:" scheme, so it needs one.
const toWebUrl = (match: string) =>
  sanitizeUrl(match) === BLOCKED_URL ? `https://${match}` : match;

export const MATCHERS = [
  createSafeLinkMatcher(URL_REGEX, toWebUrl),
  createSafeLinkMatcher(EMAIL_REGEX, (match) => `mailto:${match}`),
];
