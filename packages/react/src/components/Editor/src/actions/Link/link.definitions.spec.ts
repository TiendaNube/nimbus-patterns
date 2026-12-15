/* eslint-disable no-script-url -- unsafe URLs are the test input */
import { getSafeRel, sanitizeUrl } from "./link.definitions";

describe("GIVEN sanitizeUrl", () => {
  it.each([
    "javascript:alert(1)",
    "JAVASCRIPT:alert(1)",
    "JaVaScRiPt:alert(1)",
    "  javascript:alert(1)  ",
    "java\tscript:alert(1)",
    "java\r\nscript:alert(1)",
    "\u0000javascript:alert(1)",
    "javascript\u007F:alert(1)",
    "javascript:alert('https://tiendanube.com')",
    "javascript://tiendanube.com/%0Aalert(1)",
    "data:text/html,<script>alert(1)</script>",
    "DATA:text/html;base64,PHNjcmlwdD4=",
    "vbscript:msgbox(1)",
    "file:///etc/passwd",
    "blob:https://tiendanube.com/uuid",
    "ftp://tiendanube.com",
    "java script:alert(1)",
    "https://[",
    "",
    " \t\n ",
  ])("THEN should block %j", (url) => {
    expect(sanitizeUrl(url)).toBe("about:blank");
  });

  it.each([
    "https://tiendanube.com",
    "http://tiendanube.com/path?q=1#top",
    "HTTPS://TIENDANUBE.COM",
    "mailto:hello@tiendanube.com",
    "tel:+5491112345678",
    "sms:+5491112345678",
    "www.tiendanube.com",
    "//tiendanube.com/path",
    "/relative/path",
    "/path:with-colon",
    "#anchor",
    "?q=a:b",
    "https://",
    "http://",
  ])("THEN should keep %j", (url) => {
    expect(sanitizeUrl(url)).toBe(url);
  });

  it("THEN should remove control characters and surrounding whitespace", () => {
    expect(sanitizeUrl(" \u0000https://tienda\tnube.com\n ")).toBe(
      "https://tiendanube.com"
    );
  });

  it("THEN should block values that are not strings", () => {
    expect(sanitizeUrl(undefined as unknown as string)).toBe("about:blank");
  });
});

describe("GIVEN getSafeRel", () => {
  it("THEN should keep rel when the link does not open a new tab", () => {
    expect(getSafeRel(null, "nofollow")).toBe("nofollow");
    expect(getSafeRel("_self", undefined)).toBeNull();
  });

  it("THEN should add noopener and noreferrer for new tabs", () => {
    expect(getSafeRel("_blank", null)).toBe("noopener noreferrer");
    expect(getSafeRel("_BLANK", "nofollow noopener")).toBe(
      "nofollow noopener noreferrer"
    );
  });
});
