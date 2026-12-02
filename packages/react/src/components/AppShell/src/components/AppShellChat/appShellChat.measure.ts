/** Gap between the content card and the chat card (`spacing-2`). */
export const CHAT_LAYOUT_GAP = 8;
/** Gap plus right gutter (`spacing-2` each) kept around the cards. */
export const CHAT_LAYOUT_SPACING = 16;
/** Narrowest content card that can sit beside the chat. */
export const CONTENT_CARD_MIN_WIDTH = 320;

export interface ChatLayoutMeasure {
  /** The viewport is below the `md` breakpoint. */
  belowMd: boolean;
  /** Width of the AppShell.Body element, `0` when there is no layout. */
  bodyWidth: number;
  /** Width left for the two cards and their gap: the Body without its padding. */
  contentWidth: number;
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
  const contentWidth = Math.max(
    body.clientWidth -
      toPixels(bodyStyle.paddingLeft) -
      toPixels(bodyStyle.paddingRight),
    0
  );
  const wrapper = probeWrapper;
  wrapper.style.width = `${contentWidth}px`;

  return {
    belowMd: getComputedStyle(probeWrapper).display === "none",
    bodyWidth,
    contentWidth,
    chatWidth: probe.getBoundingClientRect().width,
  };
};

/**
 * True when the chat must take the Body width and hide the content card.
 * Both cards are displayed only when the Body holds the required width and
 * the space left inside its padding still gives the content card its minimum
 * width, so padding set by the consumer cannot shrink the card below it.
 */
export const isFullWidthChat = ({
  belowMd,
  bodyWidth,
  contentWidth,
  chatWidth,
}: ChatLayoutMeasure) => {
  if (bodyWidth === 0) return false;
  if (belowMd) return true;
  const fitsBody =
    bodyWidth >= chatWidth + CHAT_LAYOUT_SPACING + CONTENT_CARD_MIN_WIDTH;
  const fitsContent =
    contentWidth >= chatWidth + CHAT_LAYOUT_GAP + CONTENT_CARD_MIN_WIDTH;
  return !fitsBody || !fitsContent;
};
