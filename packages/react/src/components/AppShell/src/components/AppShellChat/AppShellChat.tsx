import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Box } from "@nimbus-ds/components";
import { box } from "@nimbus-ds/styles";

import { useAppShellBodyContext } from "../AppShellBody/AppShellBody.context";
import { AppShellChatProps } from "./AppShellChat.types";
import { useChatLayoutMode } from "./useChatLayoutMode";

export const APPSHELL_CHAT_DEFAULT_WIDTH = "360px";
const COLLAPSED_WIDTH = APPSHELL_CHAT_DEFAULT_WIDTH;
/** Matches the AppShell.Body right/bottom padding (`spacing-2`) under Norte UI. */
const NORTE_UI_SHELL_GUTTER = "var(--nimbus-spacing-2, 8px)";
const DEFAULT_COLLAPSED_MAX_WIDTH = {
  xs: APPSHELL_CHAT_DEFAULT_WIDTH,
  xxl: "378px",
} as const;

/**
 * Hidden box used to read the viewport side of `md` and the collapsed width
 * the chat resolves to. It never takes space or input.
 */
const PROBE_WRAPPER = box.sprinkle({ display: { xs: "none", md: "flex" } });
const PROBE_WRAPPER_STYLE: React.CSSProperties = {
  ...PROBE_WRAPPER.style,
  position: "fixed",
  top: 0,
  left: 0,
  height: 0,
  overflow: "hidden",
  visibility: "hidden",
  pointerEvents: "none",
};

/**
 * Norte UI: the chat is a card with the same chrome as the content card,
 * removed below `md`. Spacing comes from the AppShell.Body gap and padding
 * instead of margins.
 */
const NORTE_UI_CARD_PROPS = {
  backgroundColor: "neutral-background",
  borderStyle: "solid",
  borderWidth: { xs: "none", md: "1" },
  borderColor: "neutral-surfaceHighlight",
  borderRadius: { xs: "none", md: "3" },
  overflow: "hidden",
} as const;

/** Full-width chat mode: shares the single Body cell with the hidden card. */
const FULL_WIDTH_PROPS = {
  position: "sticky",
  height: "100%",
  minWidth: "0",
  top: "0",
  gridArea: "1 / 1",
} as const;

/**
 * Applied after the consumer props in the collapsed full-width chat mode, so
 * a consumer width cannot push the card past the Body edge.
 */
const FULL_WIDTH_FIT_PROPS = {
  minWidth: "0",
  maxWidth: "100%",
} as const;

const FULL_WIDTH_PLACEHOLDER_PROPS = {
  minWidth: "0",
  gridArea: "1 / 1",
} as const;

/**
 * Norte UI card layout: the handle sits in the gap between the content card
 * and the chat card. The negative margins cancel its width so the gap stays
 * the same as without a handle. A handle wider than the gap is clipped to
 * it, so it cannot paint or take pointer input over either card.
 */
const CARD_HANDLE_STYLE: React.CSSProperties = {
  display: "flex",
  alignSelf: "stretch",
  justifyContent: "center",
  flexShrink: 0,
  overflow: "hidden",
  width: NORTE_UI_SHELL_GUTTER,
  margin: `0 calc(-1 * ${NORTE_UI_SHELL_GUTTER})`,
};

const AppShellChat: React.FC<AppShellChatProps> = ({
  children,
  expanded: controlledExpanded,
  defaultExpanded = false,
  collapsedWidth,
  resizeHandle,
  ...rest
}: AppShellChatProps) => {
  const { isNorteUi, isCardLayout, chatSlot, bodyElement, reportChat } =
    useAppShellBodyContext();
  const placeholderRef = useRef<HTMLDivElement>(null);
  /**
   * Norte UI: measure against the AppShell.Body (the chat itself is portaled
   * into a `display: contents` slot that has no box of its own).
   */
  const getMeasureTarget = useCallback(
    () =>
      isNorteUi ? bodyElement : placeholderRef.current?.parentElement ?? null,
    [isNorteUi, bodyElement]
  );
  const [uncontrolledExpanded] = useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? uncontrolledExpanded;
  /** `reportChat` does nothing outside a Norte UI AppShell.Body. */
  const reportFullWidth = useCallback(
    (nextFullWidth: boolean) =>
      reportChat({ expanded: isExpanded, fullWidth: nextFullWidth }),
    [reportChat, isExpanded]
  );
  const { belowMd, fullWidth, probeWrapperRef, probeRef } = useChatLayoutMode(
    isCardLayout,
    bodyElement,
    reportFullWidth
  );

  const [portalMounted, setPortalMounted] = useState(false);
  const [portalFullWidth, setPortalFullWidth] = useState(false);
  const [bounds, setBounds] = useState({
    parentLeft: 0,
    parentTop: 0,
    collapsedWidth: COLLAPSED_WIDTH,
  });

  const measureBounds = useCallback(() => {
    const measureTarget = getMeasureTarget();
    if (placeholderRef.current && measureTarget) {
      const placeholderRect = placeholderRef.current.getBoundingClientRect();
      const rect = measureTarget.getBoundingClientRect();
      setBounds({
        collapsedWidth: `${placeholderRect.width}px`,
        parentLeft: rect.left,
        parentTop: rect.top,
      });
    }
  }, [getMeasureTarget]);

  useEffect(() => {
    if (!isExpanded) return undefined;

    measureBounds();

    const parentElement = getMeasureTarget();
    const resizeObserver =
      parentElement && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureBounds)
        : null;

    if (resizeObserver && parentElement) {
      resizeObserver.observe(parentElement);
    }
    window.addEventListener("resize", measureBounds);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", measureBounds);
    };
  }, [isExpanded, getMeasureTarget, measureBounds]);

  useEffect(() => {
    if (isExpanded) {
      measureBounds();
      setPortalMounted(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPortalFullWidth(true);
        });
      });
    } else {
      setPortalFullWidth(false);
      setPortalMounted(false);
    }
  }, [isExpanded, measureBounds]);

  useEffect(() => {
    reportChat({ expanded: isExpanded, fullWidth });
  }, [reportChat, isExpanded, fullWidth]);

  useEffect(() => () => reportChat(null), [reportChat]);

  useEffect(() => {
    if (!isExpanded || typeof document === "undefined") return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isExpanded]);

  const safeParentLeft = Math.max(bounds.parentLeft, 0);
  const safeParentTop = Math.max(bounds.parentTop, 0);
  const expandedWidth = `calc(100% - ${safeParentLeft}px)`;
  const expandedHeight = `calc(100vh - ${safeParentTop}px)`;

  const collapsedProps = {
    position: "sticky",
    height: "100%",
    maxWidth: collapsedWidth ?? DEFAULT_COLLAPSED_MAX_WIDTH,
    minWidth: collapsedWidth ?? COLLAPSED_WIDTH,
    top: "0",
    flex: "1",
    py: isCardLayout ? undefined : "2",
    mx: isCardLayout ? undefined : "2",
  } as const;

  const expandedProps = {
    position: "fixed",
    top: `${safeParentTop}px`,
    right: "0",
    width: portalFullWidth ? expandedWidth : bounds.collapsedWidth,
    height: expandedHeight,
    zIndex: "500",
    transitionProperty: "width",
    transitionDuration: "fast",
    transitionTimingFunction: "ease-out",
    p: "2",
  } as const;

  /** The chat takes the Body width and the content card is not displayed. */
  const isFullWidthCard = isCardLayout && fullWidth;
  /**
   * Narrowest width the collapsed panel can take. Consumer Box props are
   * applied after the calculated sizes, so a consumer `minWidth` is the one
   * the layout has to fit.
   */
  const effectiveMinWidth = rest.minWidth ?? collapsedProps.minWidth;

  const gutter = belowMd ? "0px" : NORTE_UI_SHELL_GUTTER;
  const norteUiExpandedProps = {
    ...expandedProps,
    p: "none",
    right: gutter,
    width: portalFullWidth
      ? `calc(100% - ${safeParentLeft}px - ${gutter})`
      : bounds.collapsedWidth,
    height: `calc(100vh - ${safeParentTop}px - ${gutter})`,
  } as const;

  const cardCollapsedProps = isFullWidthCard
    ? FULL_WIDTH_PROPS
    : collapsedProps;
  const cardLayoutProps = {
    ...(portalMounted ? norteUiExpandedProps : cardCollapsedProps),
    ...NORTE_UI_CARD_PROPS,
  };
  const baseProps = portalMounted ? expandedProps : collapsedProps;
  const activeProps = isCardLayout ? cardLayoutProps : baseProps;

  /** The handle has no panel edge to resize while the chat covers the Body. */
  const showHandle = !isExpanded && !isFullWidthCard;
  const inlineOrCardHandle =
    isCardLayout && resizeHandle ? (
      <div style={CARD_HANDLE_STYLE}>{resizeHandle}</div>
    ) : (
      resizeHandle
    );
  const handle = showHandle ? inlineOrCardHandle : null;
  const fitProps =
    isFullWidthCard && !portalMounted ? FULL_WIDTH_FIT_PROPS : undefined;

  const placeholderProps = isFullWidthCard
    ? FULL_WIDTH_PLACEHOLDER_PROPS
    : ({
        maxWidth: collapsedProps.maxWidth,
        minWidth: collapsedProps.minWidth,
        flex: "1",
        py: collapsedProps.py,
        mx: collapsedProps.mx,
      } as const);

  const content = (
    <>
      {handle}
      {portalMounted && (
        <Box
          height="100%"
          {...placeholderProps}
          pointerEvents="none"
          aria-hidden="true"
        />
      )}
      <Box {...activeProps} {...rest} {...fitProps} ref={placeholderRef}>
        {children}
      </Box>
    </>
  );

  /**
   * Norte UI: the chat renders in the slot after the page content. It waits
   * for the slot (set on AppShell.Body's first commit) instead of rendering
   * inline first, so its content mounts only once.
   */
  if (isNorteUi) {
    if (!chatSlot) return null;
    return createPortal(
      <>
        {isCardLayout && (
          <div
            ref={probeWrapperRef}
            className={PROBE_WRAPPER.className}
            style={PROBE_WRAPPER_STYLE}
            aria-hidden="true"
          >
            <Box ref={probeRef} minWidth={effectiveMinWidth} flex="0 0 auto" />
          </div>
        )}
        {content}
      </>,
      chatSlot
    );
  }

  return content;
};

AppShellChat.displayName = "AppShellChat";

export { AppShellChat };
