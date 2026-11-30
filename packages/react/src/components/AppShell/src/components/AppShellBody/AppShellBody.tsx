import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Box } from "@nimbus-ds/components";
import { box } from "@nimbus-ds/styles";

import {
  useIsNorteUiTheme,
  useIsomorphicLayoutEffect,
  useMergedRefs,
} from "../../hooks";
import { useAppShellLayoutContext } from "../../contexts/AppShellLayoutContext";
import {
  AppShellBodyContext,
  AppShellChatReport,
} from "./AppShellBody.context";
import { AppShellBodyProps } from "./AppShellBody.types";

type BodyProps = Omit<AppShellBodyProps, "ref">;
type BodyRef = React.ForwardedRef<HTMLDivElement>;

/** Existing themes: the layout that shipped before Norte UI, unchanged. */
const ExistingBody = forwardRef(
  ({ children, ...rest }: BodyProps, ref: BodyRef) => (
    <Box
      backgroundColor="neutral-surface"
      width="100%"
      overflow="auto"
      height="100%"
      {...rest}
      ref={ref}
      flex="1 1 auto"
      display="flex"
    >
      {children}
    </Box>
  )
);
ExistingBody.displayName = "AppShellBody";

/** Layout-neutral wrapper used when the content card is not drawn. */
const CONTENTS_STYLE: React.CSSProperties = { display: "contents" };
const SINGLE_CELL = "minmax(0, 1fr)";

/**
 * Norte UI: the page content sits in a wrapper followed by the chat slot.
 * With a menu the wrapper is the rounded content card and the scroll
 * container; without one it is layout-neutral and the Body scrolls. The tree
 * is the same in both cases, so adding or removing the menu only restyles it
 * and keeps the page and chat state.
 */
const NorteBody = forwardRef(
  ({ children, onScroll, ...rest }: BodyProps, ref: BodyRef) => {
    const { hasMenu } = useAppShellLayoutContext();
    const isCardLayout = hasMenu;
    const [bodyElement, setBodyElement] = useState<HTMLDivElement | null>(null);
    const [chatSlot, setChatSlot] = useState<HTMLDivElement | null>(null);
    const [chat, setChat] = useState<AppShellChatReport | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const bodyRef = useMergedRefs<HTMLDivElement>(setBodyElement, ref);

    const reportChat = useCallback(
      (report: AppShellChatReport | null) =>
        setChat((current) =>
          current?.expanded === report?.expanded &&
          current?.fullWidth === report?.fullWidth &&
          !current === !report
            ? current
            : report
        ),
      []
    );

    const contextValue = useMemo(
      () => ({
        isNorteUi: true,
        isCardLayout,
        chatSlot,
        bodyElement,
        reportChat,
      }),
      [isCardLayout, chatSlot, bodyElement, reportChat]
    );

    /** The chat takes the Body width and the content card is not displayed. */
    const isCardHidden = isCardLayout && !!chat?.fullWidth;
    /** The page must not scroll behind the expanded chat. */
    const isScrollLocked = !!chat?.expanded;

    /**
     * The hidden card keeps its box (it is only made invisible), so its
     * scroll position and the one of any scroller inside it are kept. The
     * position is also restored when the card is displayed again, in case a
     * width change moved it meanwhile.
     */
    const hiddenScrollTop = useRef<number | null>(null);
    useIsomorphicLayoutEffect(() => {
      const card = cardRef.current;
      if (!card) return;
      if (isCardHidden) {
        if (hiddenScrollTop.current === null) {
          hiddenScrollTop.current = card.scrollTop;
        }
        card.setAttribute("aria-hidden", "true");
        card.setAttribute("inert", "");
      } else {
        card.removeAttribute("aria-hidden");
        card.removeAttribute("inert");
        if (hiddenScrollTop.current !== null) {
          card.scrollTop = hiddenScrollTop.current;
          hiddenScrollTop.current = null;
        }
      }
    }, [isCardHidden]);

    /**
     * While the chat is expanded the page scroll container does not scroll:
     * `overflow: hidden` stops user input and the listener undoes scrolling
     * caused by focus or scripts. Scrollers rendered by the consumer inside
     * the page are not touched.
     */
    const scroller = isCardLayout ? cardRef.current : bodyElement;
    useEffect(() => {
      if (!isScrollLocked || !scroller) return undefined;
      const lockedScrollTop = scroller.scrollTop;
      const lockedScrollLeft = scroller.scrollLeft;
      const previousOverflow = scroller.style.overflow;
      const keepPosition = () => {
        if (scroller.scrollTop !== lockedScrollTop) {
          scroller.scrollTop = lockedScrollTop;
        }
        if (scroller.scrollLeft !== lockedScrollLeft) {
          scroller.scrollLeft = lockedScrollLeft;
        }
      };
      scroller.style.overflow = "hidden";
      scroller.addEventListener("scroll", keepPosition);
      return () => {
        scroller.removeEventListener("scroll", keepPosition);
        scroller.style.overflow = previousOverflow;
        keepPosition();
      };
    }, [isScrollLocked, scroller]);

    /**
     * Rounded content card that scrolls the page. Below `md` (where AppShell
     * hides the menu) the card chrome is removed. Built with `box.sprinkle`
     * on a plain `div` because the wrapper must also be able to render as
     * `display: contents`.
     */
    const cardStyles = useMemo(
      () =>
        isCardLayout
          ? box.sprinkle({
              boxSizing: "border-box",
              display: "flex",
              flex: "1 1 auto",
              minWidth: "0",
              height: "100%",
              overflow: "auto",
              backgroundColor: "neutral-background",
              borderStyle: "solid",
              borderWidth: { xs: "none", md: "1" },
              borderColor: "neutral-surfaceHighlight",
              borderRadius: { xs: "none", md: "3" },
            })
          : null,
      [isCardLayout]
    );

    const cardStyle = useMemo<React.CSSProperties>(() => {
      if (!cardStyles) return CONTENTS_STYLE;
      return isCardHidden
        ? { ...cardStyles.style, gridArea: "1 / 1", visibility: "hidden" }
        : cardStyles.style;
    }, [cardStyles, isCardHidden]);

    const outerProps = isCardLayout
      ? ({
          backgroundColor: "neutral-surfaceDisabled",
          width: "100%",
          height: "100%",
          minHeight: "0",
          overflow: "hidden",
          gap: { xs: "none", md: "2" },
          paddingRight: { xs: "none", md: "2" },
          paddingBottom: { xs: "none", md: "2" },
        } as const)
      : ({
          backgroundColor: "neutral-background",
          width: "100%",
          overflow: "auto",
          height: "100%",
        } as const);

    /** One cell shared by the hidden content card and the full-width chat. */
    const layoutProps = isCardHidden
      ? ({
          display: "grid",
          gridTemplateColumns: SINGLE_CELL,
          gridTemplateRows: SINGLE_CELL,
        } as const)
      : ({ display: "flex" } as const);

    return (
      <AppShellBodyContext.Provider value={contextValue}>
        <Box
          {...outerProps}
          {...rest}
          onScroll={isCardLayout ? undefined : onScroll}
          ref={bodyRef}
          flex="1 1 auto"
          {...layoutProps}
        >
          <div
            ref={cardRef}
            className={cardStyles?.className}
            style={cardStyle}
            onScroll={isCardLayout ? onScroll : undefined}
          >
            {children}
          </div>
          <div ref={setChatSlot} style={CONTENTS_STYLE} />
        </Box>
      </AppShellBodyContext.Provider>
    );
  }
);
NorteBody.displayName = "AppShellBody";

const AppShellBody = forwardRef((props: BodyProps, ref: BodyRef) => {
  const isNorteUi = useIsNorteUiTheme();
  return isNorteUi ? (
    <NorteBody {...props} ref={ref} />
  ) : (
    <ExistingBody {...props} ref={ref} />
  );
});
AppShellBody.displayName = "AppShellBody";

export { AppShellBody };
