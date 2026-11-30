/** Gap plus right gutter (`spacing-2` each) kept around the cards. */
export const CHAT_LAYOUT_SPACING = 16;
/** Narrowest content card that can sit beside the chat. */
export const CONTENT_CARD_MIN_WIDTH = 320;

export interface ChatLayoutMeasure {
  /** The viewport is below the `md` breakpoint. */
  belowMd: boolean;
  /** Width of the AppShell.Body element, `0` when there is no layout. */
  bodyWidth: number;
  /** Collapsed width the chat resolves to at the current viewport and Body. */
  chatWidth: number;
}

const toPixels = (value: string) => Number.parseFloat(value) || 0;

/**
 * Reads the layout facts that decide whether the chat and the content card
 * fit side by side. `probeWrapper` is hidden below `md` by CSS, so the
 * breakpoint has a single source; `probe` carries the chat minimum width and
 * is measured inside a box as wide as the Body content area, so any CSS
 * length or responsive value resolves as it does for the real panel.
 */
export const measureChatLayout = (
  body: HTMLElement,
  probeWrapper: HTMLElement,
  probe: HTMLElement
): ChatLayoutMeasure => {
  const bodyStyle = getComputedStyle(body);
  const bodyWidth = body.getBoundingClientRect().width;
  const contentWidth =
    body.clientWidth -
    toPixels(bodyStyle.paddingLeft) -
    toPixels(bodyStyle.paddingRight);
  const wrapper = probeWrapper;
  wrapper.style.width = `${Math.max(contentWidth, 0)}px`;

  return {
    belowMd: getComputedStyle(probeWrapper).display === "none",
    bodyWidth,
    chatWidth: probe.getBoundingClientRect().width,
  };
};

/** True when the chat must take the Body width and hide the content card. */
export const isFullWidthChat = ({
  belowMd,
  bodyWidth,
  chatWidth,
}: ChatLayoutMeasure) => {
  if (bodyWidth === 0) return false;
  return (
    belowMd ||
    bodyWidth < chatWidth + CHAT_LAYOUT_SPACING + CONTENT_CARD_MIN_WIDTH
  );
};
