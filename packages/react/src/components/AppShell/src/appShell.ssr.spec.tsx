/**
 * @jest-environment node
 */
import React from "react";
import { renderToString } from "react-dom/server";
import { useTheme } from "@nimbus-ds/styles";

import { AppShell } from "./AppShell";

jest.mock("@nimbus-ds/styles", () => ({
  ...jest.requireActual("@nimbus-ds/styles"),
  useTheme: jest.fn(),
}));

const mockedUseTheme = useTheme as jest.Mock;

const renderHtml = (theme: string, withMenu: boolean) => {
  mockedUseTheme.mockReturnValue({
    currentTheme: theme,
    changeTheme: jest.fn(),
  });
  return renderToString(
    <AppShell menu={withMenu ? <nav>Menu</nav> : undefined}>
      <AppShell.Body>
        <main>page-text</main>
        <AppShell.Chat>chat-text</AppShell.Chat>
      </AppShell.Body>
    </AppShell>
  );
};

describe("GIVEN <AppShell /> rendered on the server", () => {
  afterEach(() => mockedUseTheme.mockReset());

  it.each([
    ["next-norteui", true],
    ["next-norteui", false],
    ["next-norteui-dark", true],
  ])(
    "AC-008 leaves the chat out of the HTML under %s (menu %s)",
    (theme, withMenu) => {
      const html = renderHtml(theme, withMenu);
      expect(html).toContain("page-text");
      expect(html).not.toContain("chat-text");
    }
  );

  it.each(["base", "next"])(
    "AC-008 keeps the chat in the HTML under %s",
    (theme) => {
      expect(renderHtml(theme, true)).toContain("chat-text");
    }
  );
});
