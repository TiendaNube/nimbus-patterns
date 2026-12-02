/* eslint react/require-default-props: "off" */
import React, { createContext, useContext, useEffect, useState } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { useTheme } from "@nimbus-ds/styles";

import { AppShell } from "./AppShell";
import { measureChatLayout } from "./components/AppShellChat/appShellChat.measure";

jest.mock("@nimbus-ds/styles", () => ({
  ...jest.requireActual("@nimbus-ds/styles"),
  useTheme: jest.fn(),
}));

jest.mock("./components/AppShellChat/appShellChat.measure", () => ({
  ...jest.requireActual("./components/AppShellChat/appShellChat.measure"),
  measureChatLayout: jest.fn(),
}));

const mockedUseTheme = useTheme as jest.Mock;
const mockedMeasure = measureChatLayout as jest.Mock;

const setTheme = (currentTheme: string) =>
  mockedUseTheme.mockReturnValue({ currentTheme, changeTheme: jest.fn() });

/** Layout facts jsdom cannot compute: viewport side of `md` and widths. */
const setLayout = (
  belowMd: boolean,
  bodyWidth: number,
  chatWidth = 360,
  bodyPadding = belowMd ? 0 : 8
) =>
  mockedMeasure.mockReturnValue({
    belowMd,
    bodyWidth,
    contentWidth: Math.max(bodyWidth - bodyPadding, 0),
    chatWidth,
  });

const resizeCallbacks = new Set<() => void>();
const triggerResize = () =>
  act(() => {
    resizeCallbacks.forEach((callback) => callback());
  });

beforeAll(() => {
  global.ResizeObserver = class {
    private callback: () => void;

    constructor(callback: () => void) {
      this.callback = callback;
    }

    observe() {
      resizeCallbacks.add(this.callback);
    }

    unobserve() {
      resizeCallbacks.delete(this.callback);
    }

    disconnect() {
      resizeCallbacks.delete(this.callback);
    }
  } as unknown as typeof ResizeObserver;
});

beforeEach(() => {
  setTheme("next-norteui");
  setLayout(false, 0);
});

afterEach(() => {
  mockedUseTheme.mockReset();
  mockedMeasure.mockReset();
  resizeCallbacks.clear();
});

const menu = <div data-testid="menu-content">Menu</div>;
const handle = (
  <button type="button" data-testid="handle" aria-label="Resize" />
);

interface FixtureProps {
  withMenu?: boolean;
  withChat?: boolean;
  expanded?: boolean;
  collapsedWidth?: string;
  withHandle?: boolean;
  nested?: boolean;
  chatChildren?: React.ReactNode;
}

const Fixture: React.FC<FixtureProps> = ({
  withMenu = true,
  withChat = true,
  expanded,
  collapsedWidth,
  withHandle = false,
  nested = false,
  chatChildren = <input data-testid="chat-input" />,
}: FixtureProps) => {
  const chat = withChat && (
    <AppShell.Chat
      data-testid="chat-element"
      expanded={expanded}
      collapsedWidth={collapsedWidth}
      resizeHandle={withHandle ? handle : undefined}
    >
      {chatChildren}
    </AppShell.Chat>
  );
  return (
    <AppShell menu={withMenu ? menu : undefined}>
      <AppShell.Header rightSlot="Actions" />
      <AppShell.Body data-testid="body-element">
        {nested && <div data-testid="consumer-wrapper">{chat}</div>}
        <input data-testid="page-input" />
        {!nested && chat}
      </AppShell.Body>
    </AppShell>
  );
};

const getBody = () => screen.getByTestId("body-element");
const getCard = () =>
  screen.getByTestId("page-input").parentElement as HTMLElement;
const getChat = () => screen.getByTestId("chat-element");
const follows = (a: Element, b: Element) =>
  // eslint-disable-next-line no-bitwise
  !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe("GIVEN <AppShell /> under a Norte UI theme", () => {
  describe("AC-005 full-width chat below md", () => {
    it("AC-005 hides the content card, keeps it mounted and out of the accessibility tree", () => {
      setLayout(true, 375);
      render(<Fixture withHandle />);
      const card = getCard();
      expect(card.parentElement).toBe(getBody());
      expect(card.style.visibility).toBe("hidden");
      expect(card.style.clipPath).toBe("inset(50%)");
      expect(card.getAttribute("aria-hidden")).toBe("true");
      expect(card.hasAttribute("inert")).toBe(true);
      expect(screen.getByTestId("page-input")).toBeInTheDocument();
      expect(screen.queryByTestId("handle")).toBeNull();
      expect(getChat().style.cssText).not.toContain("360px");
    });

    it("AC-005 shows the card again with its state and scroll position when the chat is removed", () => {
      setLayout(false, 1040);
      const { rerender } = render(<Fixture />);
      const pageInput = screen.getByTestId("page-input");
      fireEvent.change(pageInput, { target: { value: "abc" } });
      getCard().scrollTop = 120;
      setLayout(true, 375);
      triggerResize();
      expect(getCard().style.visibility).toBe("hidden");
      getCard().scrollTop = 0;
      rerender(<Fixture withChat={false} />);
      const card = getCard();
      expect(card.style.visibility).toBe("");
      expect(card.style.clipPath).toBe("");
      expect(card.hasAttribute("aria-hidden")).toBe(false);
      expect(card.hasAttribute("inert")).toBe(false);
      expect(card.scrollTop).toBe(120);
      expect(screen.getByTestId("page-input")).toBe(pageInput);
      expect(pageInput).toHaveValue("abc");
    });
  });

  describe("AC-007 chat placement", () => {
    it.each([
      [true, false],
      [true, true],
      [false, false],
      [false, true],
    ])(
      "AC-007 places the chat after the page content (menu %s, nested %s)",
      (withMenu, nested) => {
        render(<Fixture withMenu={withMenu} nested={nested} />);
        const page = screen.getByTestId("page-input");
        const chat = getChat();
        expect(follows(page, chat)).toBe(true);
        expect(page.parentElement?.contains(chat)).toBe(false);
        const wrapper = screen.queryByTestId("consumer-wrapper");
        expect(wrapper?.contains(chat) ?? false).toBe(false);
      }
    );
  });

  describe("AC-008 chat mounting", () => {
    it.each([true, false])(
      "AC-008 mounts the chat content once (menu %s)",
      (withMenu) => {
        const onMount = jest.fn();
        const onUnmount = jest.fn();
        const Probe = () => {
          useEffect(() => {
            onMount();
            return onUnmount;
          }, []);
          return <span>chat</span>;
        };
        render(<Fixture withMenu={withMenu} chatChildren={<Probe />} />);
        expect(onMount).toHaveBeenCalledTimes(1);
        expect(onUnmount).not.toHaveBeenCalled();
      }
    );
  });

  describe("AC-009 menu changes", () => {
    it.each(["next-norteui", "base"])(
      "AC-009 keeps page and chat state when the menu is removed and added (%s)",
      (theme) => {
        setTheme(theme);
        const { rerender } = render(<Fixture />);
        const pageInput = screen.getByTestId("page-input");
        const chatInput = screen.getByTestId("chat-input");
        fireEvent.change(pageInput, { target: { value: "page" } });
        fireEvent.change(chatInput, { target: { value: "chat" } });
        rerender(<Fixture withMenu={false} />);
        rerender(<Fixture />);
        expect(screen.getByTestId("page-input")).toBe(pageInput);
        expect(screen.getByTestId("chat-input")).toBe(chatInput);
        expect(pageInput).toHaveValue("page");
        expect(chatInput).toHaveValue("chat");
      }
    );
  });

  describe("AC-011 expanded chat", () => {
    it("AC-011 locks the content card scroll while expanded and restores it on collapse", () => {
      const { rerender } = render(<Fixture />);
      getCard().scrollTop = 200;
      rerender(<Fixture expanded />);
      expect(getCard().style.overflow).toBe("hidden");
      getCard().scrollTop = 350;
      fireEvent.scroll(getCard());
      expect(getCard().scrollTop).toBe(200);
      rerender(<Fixture expanded={false} />);
      expect(getCard().style.overflow).toBe("");
      expect(getCard().scrollTop).toBe(200);
    });

    it("AC-011 locks the Body scroll while expanded without a menu", () => {
      const { rerender } = render(<Fixture withMenu={false} />);
      rerender(<Fixture withMenu={false} expanded />);
      expect(getBody().style.overflow).toBe("hidden");
      rerender(<Fixture withMenu={false} expanded={false} />);
      expect(getBody().style.overflow).toBe("");
    });

    it("AC-011 does not lock the Body scroll in existing themes", () => {
      setTheme("base");
      render(<Fixture expanded />);
      expect(getBody().style.overflow).toBe("");
    });
  });

  describe("AC-013 and AC-015 resize handle", () => {
    it("AC-013 renders the handle between the cards when both are displayed", () => {
      setLayout(false, 1040);
      render(<Fixture withHandle />);
      const handleElement = screen.getByTestId("handle");
      expect(getCard().contains(handleElement)).toBe(false);
      expect(follows(getCard(), handleElement)).toBe(true);
      expect(follows(handleElement, getChat())).toBe(true);
      expect(handleElement.getAttribute("role")).toBeNull();
      expect(handleElement.getAttribute("tabindex")).toBeNull();
    });

    it("AC-013 clips a handle wider than the gap so it does not overlap the cards", () => {
      setLayout(false, 1040);
      render(<Fixture withHandle />);
      const wrapper = screen.getByTestId("handle").parentElement;
      expect(wrapper?.style.overflow).toBe("hidden");
      expect(wrapper?.style.flexShrink).toBe("0");
    });

    it("AC-013 does not render the handle in the full-width chat mode from md", () => {
      setLayout(false, 432);
      render(<Fixture withHandle />);
      expect(screen.queryByTestId("handle")).toBeNull();
    });

    it.each(["next-norteui", "base"])(
      "AC-015 hides the handle while expanded and shows it after collapse (%s)",
      (theme) => {
        setTheme(theme);
        const { rerender } = render(<Fixture withHandle expanded />);
        expect(screen.queryByTestId("handle")).toBeNull();
        rerender(<Fixture withHandle expanded={false} />);
        expect(screen.getByTestId("handle")).toBeInTheDocument();
      }
    );
  });

  describe("AC-017 Body ref", () => {
    it.each(["next-norteui", "base"])(
      "AC-017 attaches, replaces and releases refs (%s)",
      (theme) => {
        setTheme(theme);
        const first = React.createRef<HTMLDivElement>();
        const cleanup = jest.fn();
        const second = jest.fn(() => cleanup);
        const App = ({ bodyRef }: { bodyRef: React.Ref<HTMLDivElement> }) => (
          <AppShell menu={menu}>
            <AppShell.Body ref={bodyRef} data-testid="body-element">
              <input data-testid="page-input" />
              <AppShell.Chat data-testid="chat-element">Chat</AppShell.Chat>
            </AppShell.Body>
          </AppShell>
        );
        const { rerender, unmount } = render(<App bodyRef={first} />);
        const body = getBody();
        expect(first.current).toBe(body);
        rerender(<App bodyRef={second} />);
        expect(first.current).toBeNull();
        expect(second).toHaveBeenCalledWith(body);
        expect(follows(screen.getByTestId("page-input"), getChat())).toBe(true);
        unmount();
        expect(cleanup).toHaveBeenCalledTimes(1);
        expect(second).not.toHaveBeenCalledWith(null);
      }
    );

    it("AC-017 resolves to the Body element, not the content card", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <AppShell menu={menu}>
          <AppShell.Body ref={ref} data-testid="body-element">
            <input data-testid="page-input" />
          </AppShell.Body>
        </AppShell>
      );
      expect(ref.current).toBe(getBody());
      expect(ref.current).not.toBe(getCard());
    });
  });

  describe("AC-022 consumer wrappers", () => {
    const Context = createContext("default");
    const ChatButton = () => (
      <button type="button" data-testid="chat-button">
        {useContext(Context)}
      </button>
    );
    const renderWrapped = (onWrapperClick: () => void) =>
      render(
        <AppShell>
          <AppShell.Body data-testid="body-element">
            <input data-testid="page-input" />
            <Context.Provider value="provided">
              <form id="outer-form">
                {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                <div onClick={onWrapperClick}>
                  <fieldset disabled>
                    <AppShell.Chat data-testid="chat-element">
                      <ChatButton />
                    </AppShell.Chat>
                  </fieldset>
                </div>
              </form>
            </Context.Provider>
          </AppShell.Body>
        </AppShell>
      );

    it("AC-022 keeps React context and events but not DOM-ancestor semantics", () => {
      const onWrapperClick = jest.fn();
      renderWrapped(onWrapperClick);
      const button = screen.getByTestId("chat-button") as HTMLButtonElement;
      expect(button).toHaveTextContent("provided");
      expect(button).not.toBeDisabled();
      expect(button.form).toBeNull();
      fireEvent.click(button);
      expect(onWrapperClick).toHaveBeenCalledTimes(1);
    });

    it("AC-022 keeps the DOM position in existing themes", () => {
      setTheme("base");
      renderWrapped(jest.fn());
      const button = screen.getByTestId("chat-button") as HTMLButtonElement;
      expect(button).toBeDisabled();
      expect(button.form?.id).toBe("outer-form");
    });
  });

  describe("AC-023 full-width chat from md when both cards do not fit", () => {
    it.each([
      [432, 360, true],
      [432, 600, true],
      [695, 360, true],
      [696, 360, false],
      [696, 600, true],
      [1040, 600, false],
    ])(
      "AC-023 Body %ipx with a %ipx chat: full width %s",
      (bodyWidth, chatWidth, fullWidth) => {
        setLayout(false, bodyWidth, chatWidth);
        render(<Fixture withHandle />);
        expect(getCard().style.visibility).toBe(fullWidth ? "hidden" : "");
        expect(getCard().hasAttribute("inert")).toBe(fullWidth);
        expect(!!screen.queryByTestId("handle")).toBe(!fullWidth);
      }
    );

    it("AC-023 switches modes without remounting and shows the handle again", () => {
      const Resizable = () => {
        const [width, setWidth] = useState("600px");
        return (
          <>
            <button
              type="button"
              data-testid="shrink"
              aria-label="Shrink"
              onClick={() => setWidth("360px")}
            />
            <Fixture withHandle collapsedWidth={width} />
          </>
        );
      };
      setLayout(false, 696, 600);
      render(<Resizable />);
      const pageInput = screen.getByTestId("page-input");
      const chatInput = screen.getByTestId("chat-input");
      fireEvent.change(pageInput, { target: { value: "page" } });
      fireEvent.change(chatInput, { target: { value: "chat" } });
      expect(screen.queryByTestId("handle")).toBeNull();
      setLayout(false, 696, 360);
      fireEvent.click(screen.getByTestId("shrink"));
      triggerResize();
      expect(screen.getByTestId("handle")).toBeInTheDocument();
      expect(getCard().style.visibility).toBe("");
      expect(screen.getByTestId("page-input")).toBe(pageInput);
      expect(screen.getByTestId("chat-input")).toBe(chatInput);
      expect(pageInput).toHaveValue("page");
      expect(chatInput).toHaveValue("chat");
    });

    it.each([
      [700, 40, true],
      [728, 40, false],
      [696, 0, false],
    ])(
      "AC-023 Body %ipx with %ipx of Body padding: full width %s",
      (bodyWidth, bodyPadding, fullWidth) => {
        setLayout(false, bodyWidth, 360, bodyPadding);
        render(<Fixture withHandle />);
        expect(getCard().style.visibility).toBe(fullWidth ? "hidden" : "");
      }
    );

    it("AC-005 keeps the full-width chat inside the Body when the consumer sets a width", () => {
      const renderChat = () =>
        render(
          <AppShell menu={menu}>
            <AppShell.Body>
              <input data-testid="page-input" />
              <AppShell.Chat data-testid="chat-element" minWidth="480px">
                Chat
              </AppShell.Chat>
            </AppShell.Body>
          </AppShell>
        );
      setLayout(true, 375);
      const { unmount } = renderChat();
      expect(getChat().style.cssText).not.toContain("480px");
      unmount();
      setLayout(false, 1040);
      renderChat();
      expect(getChat().style.cssText).toContain("480px");
    });

    it("AC-023 leaves the card at its saved position when it is shown again under the expanded chat", () => {
      setLayout(false, 1040);
      const { rerender } = render(<Fixture />);
      getCard().scrollTop = 120;
      setLayout(false, 432);
      triggerResize();
      getCard().scrollTop = 0;
      rerender(<Fixture expanded />);
      setLayout(false, 1040);
      triggerResize();
      const card = getCard();
      expect(card.style.visibility).toBe("");
      expect(card.scrollTop).toBe(120);
      fireEvent.scroll(card);
      expect(card.scrollTop).toBe(120);
      rerender(<Fixture />);
      expect(getCard().scrollTop).toBe(120);
    });

    it("AC-023 restores the offset the card had before the full-width mode changed its width", () => {
      setLayout(false, 1040);
      render(<Fixture />);
      const card = getCard();
      // The hidden card is as wide as the Body: its content is shorter and
      // the browser clamps the offset, which jsdom does not do by itself.
      let offset = 0;
      Object.defineProperty(card, "scrollTop", {
        configurable: true,
        get: () =>
          card.style.visibility === "hidden" ? Math.min(offset, 1850) : offset,
        set: (value: number) => {
          offset = value;
        },
      });
      card.scrollTop = 2930;
      setLayout(false, 432);
      triggerResize();
      expect(card.style.visibility).toBe("hidden");
      offset = 1850;
      setLayout(false, 1040);
      triggerResize();
      expect(card.style.visibility).toBe("");
      expect(card.scrollTop).toBe(2930);
    });

    const mockCardWidth = (card: HTMLElement) => {
      const size = { width: 0 };
      Object.defineProperty(card, "clientWidth", {
        configurable: true,
        get: () => size.width,
      });
      return size;
    };

    it("AC-023 restores the offset the card had before a Body resize rewrapped it", () => {
      setLayout(false, 1040);
      render(<Fixture />);
      const card = getCard();
      const size = mockCardWidth(card);
      size.width = 664;
      card.scrollTop = 1500;
      fireEvent.scroll(card);
      // The browser narrows the card and scroll anchoring moves the offset
      // before the full-width mode is evaluated.
      size.width = 320;
      card.scrollTop = 2930;
      setLayout(false, 432);
      triggerResize();
      expect(card.style.visibility).toBe("hidden");
      size.width = 1032;
      fireEvent.scroll(card);
      size.width = 664;
      setLayout(false, 1040);
      triggerResize();
      expect(card.style.visibility).toBe("");
      expect(card.scrollTop).toBe(1500);
    });

    it("AC-023 restores the offset when the reflow scroll event arrives before the resize observer", () => {
      setLayout(false, 1040);
      render(<Fixture />);
      const card = getCard();
      const size = mockCardWidth(card);
      size.width = 664;
      card.scrollTop = 1500;
      fireEvent.scroll(card);
      size.width = 320;
      card.scrollTop = 2930;
      fireEvent.scroll(card);
      setLayout(false, 432);
      triggerResize();
      expect(card.style.visibility).toBe("hidden");
      size.width = 664;
      setLayout(false, 1040);
      triggerResize();
      expect(card.scrollTop).toBe(1500);
    });

    it("AC-023 keeps the offsets of other widths through the scroll event of the restoration", () => {
      setLayout(false, 1040);
      render(<Fixture />);
      const card = getCard();
      const size = mockCardWidth(card);
      size.width = 664;
      card.scrollTop = 1500;
      fireEvent.scroll(card);
      size.width = 320;
      card.scrollTop = 2930;
      setLayout(false, 432);
      triggerResize();
      // Shown at a width it never had: the card takes the saved offset.
      size.width = 700;
      setLayout(false, 1076);
      triggerResize();
      expect(card.style.visibility).toBe("");
      expect(card.scrollTop).toBe(2930);
      fireEvent.scroll(card);
      triggerResize();
      size.width = 320;
      card.scrollTop = 2940;
      setLayout(false, 432);
      triggerResize();
      expect(card.style.visibility).toBe("hidden");
      size.width = 664;
      setLayout(false, 1040);
      triggerResize();
      expect(card.scrollTop).toBe(1500);
      fireEvent.scroll(card);
      size.width = 320;
      card.scrollTop = 2930;
      setLayout(false, 432);
      triggerResize();
      size.width = 700;
      setLayout(false, 1076);
      triggerResize();
      expect(card.scrollTop).toBe(2930);
    });

    it("AC-023 restores the offset on two consecutive hide and show cycles", () => {
      setLayout(false, 1040);
      const { rerender } = render(<Fixture />);
      const card = getCard();
      const size = mockCardWidth(card);
      size.width = 664;
      card.scrollTop = 1500;
      fireEvent.scroll(card);
      // The card is hidden by a render, before its observer reports the
      // narrower width.
      [
        [2930, "361px"],
        [2931, "362px"],
      ].forEach(([narrowOffset, collapsedWidth]) => {
        size.width = 320;
        card.scrollTop = narrowOffset as number;
        setLayout(false, 432);
        rerender(<Fixture collapsedWidth={collapsedWidth as string} />);
        expect(card.style.visibility).toBe("hidden");
        size.width = 664;
        setLayout(false, 1040);
        triggerResize();
        expect(card.style.visibility).toBe("");
        expect(card.scrollTop).toBe(1500);
        fireEvent.scroll(card);
      });
    });

    it("AC-023 drops the offsets of other widths once the page is scrolled", () => {
      setLayout(false, 1040);
      render(<Fixture />);
      const card = getCard();
      const size = mockCardWidth(card);
      size.width = 664;
      card.scrollTop = 1500;
      fireEvent.scroll(card);
      size.width = 500;
      card.scrollTop = 1800;
      triggerResize();
      card.scrollTop = 5000;
      fireEvent.scroll(card);
      size.width = 320;
      card.scrollTop = 6000;
      setLayout(false, 432);
      triggerResize();
      expect(card.style.visibility).toBe("hidden");
      size.width = 664;
      setLayout(false, 1040);
      triggerResize();
      expect(card.scrollTop).toBe(6000);
      // Back at the width it was scrolled at, the card takes that offset.
      size.width = 320;
      setLayout(false, 432);
      triggerResize();
      size.width = 500;
      setLayout(false, 1040);
      triggerResize();
      expect(card.scrollTop).toBe(5000);
    });

    it("AC-023 measures the chat with the minimum width set by the consumer", () => {
      setLayout(false, 1040);
      const { rerender } = render(
        <AppShell menu={menu}>
          <AppShell.Body>
            <AppShell.Chat data-testid="chat-element" minWidth="800px">
              Chat
            </AppShell.Chat>
          </AppShell.Body>
        </AppShell>
      );
      const getProbe = () =>
        document.querySelector<HTMLElement>(
          '[aria-hidden="true"][style*="position: fixed"] > *'
        );
      expect(getProbe()?.style.cssText).toContain("800px");
      rerender(
        <AppShell menu={menu}>
          <AppShell.Body>
            <AppShell.Chat data-testid="chat-element" collapsedWidth="420px">
              Chat
            </AppShell.Chat>
          </AppShell.Body>
        </AppShell>
      );
      expect(getProbe()?.style.cssText).toContain("420px");
    });

    it("AC-023 does not apply outside the card layout", () => {
      setLayout(false, 432);
      render(<Fixture withMenu={false} withHandle />);
      expect(screen.getByTestId("handle")).toBeInTheDocument();
      expect(screen.getByTestId("page-input")).toBeVisible();
    });
  });
});
