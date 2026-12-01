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
  isSameChatReport,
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

/**
 * Content card while the full-width chat is displayed. It keeps its box, so
 * its scroll position survives. `visibility` alone can be undone by a
 * descendant, so the clip removes the whole subtree from painting and from
 * pointer hit testing.
 */
const HIDDEN_CARD_STYLE: React.CSSProperties = {
  gridArea: "1 / 1",
  visibility: "hidden",
  clipPath: "inset(50%)",
};

/** Widths remembered for the content card offset; one viewport drag fits. */
const MAX_REMEMBERED_WIDTHS = 64;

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
          isSameChatReport(current, report) ? current : report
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
    /**
     * Offset of the card read while it still has its two-card geometry.
     * Hiding the card widens it to the Body, wrapping content gets shorter and
     * the browser clamps `scrollTop`, so the offset is read during the render
     * that hides the card, before that commit changes the DOM, together with
     * the width it belongs to. A render that is discarded is overwritten by
     * the one that commits.
     */
    const preHide = useRef<{ top: number; width: number } | null>(null);
    if (isCardHidden && hiddenScrollTop.current === null && cardRef.current) {
      preHide.current = {
        top: cardRef.current.scrollTop,
        width: cardRef.current.clientWidth,
      };
    }
    /**
     * Offset the displayed card had at each of its widths. When the Body is
     * resized the browser narrows the card and rewraps its content before the
     * full-width mode is evaluated, and scroll anchoring moves `scrollTop` to
     * follow the content, so the offset read when the card is hidden already
     * belongs to a narrower card. A width change adds a record and keeps the
     * others; a scroll at an unchanged width is the user moving the page and
     * drops them. The card shown again takes the record of its width.
     */
    const offsetsByWidth = useRef(new Map<number, number>());
    const rememberOffset = useCallback(
      (width: number, top: number, keepOthers: boolean) => {
        const offsets = offsetsByWidth.current;
        if (!keepOthers) offsets.clear();
        offsets.delete(width);
        offsets.set(width, top);
        if (offsets.size > MAX_REMEMBERED_WIDTHS) {
          offsets.delete(offsets.keys().next().value as number);
        }
      },
      []
    );
    useEffect(() => {
      const card = cardRef.current;
      if (!isCardLayout || !card) return undefined;
      const offsets = offsetsByWidth.current;
      let lastWidth = card.clientWidth;
      rememberOffset(lastWidth, card.scrollTop, false);
      const onResize = () => {
        if (hiddenScrollTop.current !== null) return;
        const width = card.clientWidth;
        if (width === lastWidth) return;
        lastWidth = width;
        rememberOffset(width, card.scrollTop, true);
      };
      const onCardScroll = () => {
        if (hiddenScrollTop.current !== null) return;
        const width = card.clientWidth;
        lastWidth = width;
        if (offsets.get(width) === card.scrollTop) return;
        rememberOffset(width, card.scrollTop, false);
      };
      card.addEventListener("scroll", onCardScroll);
      const observer =
        typeof ResizeObserver === "undefined"
          ? null
          : new ResizeObserver(onResize);
      observer?.observe(card);
      return () => {
        card.removeEventListener("scroll", onCardScroll);
        observer?.disconnect();
        offsets.clear();
      };
    }, [isCardLayout, rememberOffset]);
    /** Position the expanded-chat scroll lock holds the page at. */
    const lockedPosition = useRef<{ top: number; left: number } | null>(null);
    useIsomorphicLayoutEffect(() => {
      const card = cardRef.current;
      if (!card) return;
      if (isCardHidden) {
        if (hiddenScrollTop.current === null) {
          const { top, width } = preHide.current ?? {
            top: card.scrollTop,
            width: card.clientWidth,
          };
          hiddenScrollTop.current = top;
          // A width without a record was narrowed by the resize that hides
          // the card; a known width with another offset was scrolled.
          const offsets = offsetsByWidth.current;
          if (offsets.get(width) !== top) {
            rememberOffset(width, top, !offsets.has(width));
          }
        }
        preHide.current = null;
        card.setAttribute("aria-hidden", "true");
        card.setAttribute("inert", "");
      } else {
        card.removeAttribute("aria-hidden");
        card.removeAttribute("inert");
        if (hiddenScrollTop.current !== null) {
          const top =
            offsetsByWidth.current.get(card.clientWidth) ??
            hiddenScrollTop.current;
          card.scrollTop = top;
          if (lockedPosition.current) lockedPosition.current.top = top;
          hiddenScrollTop.current = null;
        }
      }
    }, [isCardHidden, rememberOffset]);

    /**
     * While the chat is expanded the page scroll container does not scroll:
     * `overflow: hidden` stops user input and the listener undoes scrolling
     * caused by focus or scripts. Scrollers rendered by the consumer inside
     * the page are not touched. A hidden content card is locked at the
     * position saved for it, so the lock and the reveal agree on one offset.
     */
    const scroller = isCardLayout ? cardRef.current : bodyElement;
    useEffect(() => {
      if (!isScrollLocked || !scroller) return undefined;
      const savedTop =
        scroller === cardRef.current ? hiddenScrollTop.current : null;
      lockedPosition.current = {
        top: savedTop ?? scroller.scrollTop,
        left: scroller.scrollLeft,
      };
      const previousOverflow = scroller.style.overflow;
      const keepPosition = () => {
        const locked = lockedPosition.current;
        if (!locked) return;
        if (scroller.scrollTop !== locked.top) scroller.scrollTop = locked.top;
        if (scroller.scrollLeft !== locked.left) {
          scroller.scrollLeft = locked.left;
        }
      };
      scroller.style.overflow = "hidden";
      scroller.addEventListener("scroll", keepPosition);
      return () => {
        scroller.removeEventListener("scroll", keepPosition);
        scroller.style.overflow = previousOverflow;
        keepPosition();
        lockedPosition.current = null;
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
        ? { ...cardStyles.style, ...HIDDEN_CARD_STYLE }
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
