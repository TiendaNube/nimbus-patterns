import React from "react";
import { render } from "@testing-library/react";
import { ThemeProvider, Theme } from "@nimbus-ds/styles";

import { AppShell } from "./AppShell";

beforeAll(() => {
  global.ResizeObserver =
    global.ResizeObserver ||
    jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));
});

type ChatState = "absent" | "collapsed" | "expanded";

const renderFixture = (theme: Theme, withMenu: boolean, chat: ChatState) => {
  const { container, unmount } = render(
    <ThemeProvider theme={theme}>
      <AppShell menu={withMenu ? <nav>Menu</nav> : undefined}>
        <AppShell.Header rightSlot="Actions" />
        <AppShell.Body>
          <main>Page</main>
          {chat !== "absent" && (
            <AppShell.Chat expanded={chat === "expanded"}>Chat</AppShell.Chat>
          )}
        </AppShell.Body>
      </AppShell>
    </ThemeProvider>
  );
  const html = (container.firstElementChild as HTMLElement).innerHTML;
  unmount();
  return html;
};

/**
 * AC-002: the snapshot was recorded from AppShell at commit
 * 7c9d39d8e0e848973fec91372bd67b10667a6f9c, the pre-revision reference.
 */
describe("AC-002 existing themes render the pre-revision DOM", () => {
  const themes: Theme[] = ["base", "dark", "next", "next-dark"];
  const chatStates: ChatState[] = ["absent", "collapsed", "expanded"];

  themes.forEach((theme) => {
    [true, false].forEach((withMenu) => {
      chatStates.forEach((chat) => {
        it(`${theme}, ${withMenu ? "menu" : "no menu"}, chat ${chat}`, () => {
          expect(renderFixture(theme, withMenu, chat)).toMatchSnapshot();
        });
      });
    });
  });
});
