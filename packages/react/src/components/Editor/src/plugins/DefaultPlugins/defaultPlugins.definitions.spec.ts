/* eslint-disable no-script-url -- unsafe URLs are the test input */
import { sanitizeUrl } from "../../actions/Link/link.definitions";
import { MATCHERS, validateUrl } from "./defaultPlugins.definitions";

describe("GIVEN validateUrl", () => {
  it.each([
    "javascript:alert(1)",
    "JAVASCRIPT:alert(1)",
    "java\tscript:alert(1)",
    "\u0000javascript:alert(1)",
    "javascript:alert('https://tiendanube.com')",
    "javascript:alert('www.tiendanube.com')",
    "javascript:alert('a@tiendanube.com')",
    "data:text/html,<script>alert(1)</script>",
    "data:text/html,https://tiendanube.com",
    "vbscript:msgbox(1)",
    "VBScript:msgbox('https://tiendanube.com')",
    "visit https://tiendanube.com",
    "tiendanube",
    "",
    " \u0000 ",
  ])("THEN should reject %j", (url) => {
    expect(validateUrl(url)).toBe(false);
  });

  it.each([
    "https://",
    "https://tiendanube.com",
    "http://localhost:3000/path?q=1#top",
    "https://tiendanube.com\n",
    "mailto:hello@tiendanube.com",
    "hello@tiendanube.com",
    "tel:+5491112345678",
    "sms:+5491112345678",
    "www.tiendanube.com",
    "/relative/path",
    "./relative",
    "#anchor",
    "?q=1",
  ])("THEN should accept %j", (url) => {
    expect(validateUrl(url)).toBe(true);
  });
});

describe("GIVEN the auto link MATCHERS", () => {
  const match = (text: string) =>
    MATCHERS.map((matcher) => matcher(text)).find(Boolean);

  it.each([
    ["javascript:alert(1)//https://tiendanube.com", "https://tiendanube.com"],
    ["Note: www.tiendanube.com", "www.tiendanube.com"],
    ["www.tiendanube.com:8080", "https://www.tiendanube.com:8080"],
    ["write to hello@tiendanube.com", "mailto:hello@tiendanube.com"],
  ])("THEN should build the URL of %j from the match only", (text, url) => {
    expect(match(text)?.url).toBe(url);
    expect(sanitizeUrl(url)).toBe(url);
  });

  it("THEN should not match plain text", () => {
    expect(match("plain text")).toBeUndefined();
  });
});
