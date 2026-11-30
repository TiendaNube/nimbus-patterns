import { ReactNode } from "react";
import { BoxProps } from "@nimbus-ds/components";

/**
 * Properties specific to the AppShellChat component.
 */
export interface AppShellChatProperties {
  /**
   * Default expanded state for uncontrolled usage.
   */
  defaultExpanded?: boolean;
  /**
   * Whether the chat panel is expanded to overlay mode, filling the parent container area.
   * The overlay auto-detects the parent bounds (respecting menu and header).
   */
  expanded?: boolean;
  /**
   * Width of the chat panel in collapsed (non-expanded) mode.
   * Accepts any valid CSS length value (e.g. "360px", "25vw") or a responsive
   * object keyed by breakpoint (e.g. `{ xs: "360px", xxl: "378px" }`).
   * Useful for consumer-controlled resize interactions such as a drag handle.
   * When omitted, defaults to the responsive `{ xs: "360px", xxl: "378px" }`.
   * Under the Norte UI card layout it is not applied while the chat takes the
   * AppShell.Body width: below the `md` breakpoint, and from `md` when the
   * Body cannot hold the chat beside a content card of at least 320px.
   */
  collapsedWidth?: NonNullable<BoxProps["maxWidth"]>;
  /**
   * Optional consumer-owned resize handle rendered right before the chat panel.
   * Under the Norte UI card layout it is placed in the gap between the content
   * card and the chat card; otherwise it is rendered inline before the panel.
   * It is not rendered while the chat is expanded, nor while the chat takes
   * the AppShell.Body width under the Norte UI card layout.
   */
  resizeHandle?: ReactNode;
}

export type AppShellChatProps = AppShellChatProperties &
  Omit<BoxProps, "position">;
