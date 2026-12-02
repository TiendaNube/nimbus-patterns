import { useCallback, useEffect, useRef, useState } from "react";
import { unstable_batchedUpdates as batchedUpdates } from "react-dom";

import { useIsomorphicLayoutEffect } from "../../hooks";
import { isFullWidthChat, measureChatLayout } from "./appShellChat.measure";

interface ChatLayoutMode {
  /** The viewport is below the `md` breakpoint. */
  belowMd: boolean;
  /** The chat takes the Body width and the content card is not displayed. */
  fullWidth: boolean;
}

const TWO_CARDS: ChatLayoutMode = { belowMd: false, fullWidth: false };

/**
 * Norte UI card layout: decides whether the chat and the content card fit
 * side by side in AppShell.Body. Starts as "both fit" (also on the server)
 * and is evaluated before paint and whenever the Body or the chat collapsed
 * width change. `onFullWidthChange` runs in the same update as the mode, so
 * AppShell.Body and the chat switch layouts in one commit and the content
 * card never takes an in-between width.
 */
export const useChatLayoutMode = (
  enabled: boolean,
  bodyElement: HTMLElement | null,
  onFullWidthChange: (fullWidth: boolean) => void
) => {
  const probeWrapperRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<ChatLayoutMode>(TWO_CARDS);

  const evaluate = useCallback(() => {
    const probeWrapper = probeWrapperRef.current;
    const probe = probeRef.current;
    if (!enabled || !bodyElement || !probeWrapper || !probe) {
      setMode(TWO_CARDS);
      return;
    }
    const measure = measureChatLayout(bodyElement, probeWrapper, probe);
    const next = {
      belowMd: measure.belowMd,
      fullWidth: isFullWidthChat(measure),
    };
    batchedUpdates(() => {
      onFullWidthChange(next.fullWidth);
      setMode((current) =>
        current.belowMd === next.belowMd && current.fullWidth === next.fullWidth
          ? current
          : next
      );
    });
  }, [enabled, bodyElement, onFullWidthChange]);

  useIsomorphicLayoutEffect(evaluate);

  useEffect(() => {
    if (!enabled || !bodyElement) return undefined;
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(evaluate)
        : null;
    observer?.observe(bodyElement);
    if (probeRef.current) observer?.observe(probeRef.current);
    window.addEventListener("resize", evaluate);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", evaluate);
    };
  }, [enabled, bodyElement, evaluate]);

  return { ...mode, probeWrapperRef, probeRef };
};
