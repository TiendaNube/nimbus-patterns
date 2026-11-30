import { createContext, useContext } from "react";

/** What AppShell.Chat tells AppShell.Body about itself under Norte UI. */
export interface AppShellChatReport {
  /** The chat is expanded as an overlay. */
  expanded: boolean;
  /** The chat takes the Body width and the content card is not displayed. */
  fullWidth: boolean;
}

export interface AppShellBodyContextValue {
  /** True when AppShell.Body renders under a Norte UI theme. */
  isNorteUi: boolean;
  /**
   * Norte UI only: true when AppShell.Body renders the content card layout
   * (Norte UI theme and a menu next to the content).
   */
  isCardLayout: boolean;
  /**
   * Norte UI only: element rendered after the page content where
   * AppShell.Chat portals itself, so it always sits outside the content card
   * even when consumers nest it inside their own wrappers.
   */
  chatSlot: HTMLElement | null;
  /**
   * Norte UI only: the AppShell.Body element, used by AppShell.Chat to
   * measure the area its expanded overlay should cover.
   */
  bodyElement: HTMLElement | null;
  /** Norte UI only: reports the chat state, or `null` when it unmounts. */
  reportChat: (report: AppShellChatReport | null) => void;
}

const noop = () => undefined;

/** True when both reports describe the same chat state. */
export const isSameChatReport = (
  first: AppShellChatReport | null,
  second: AppShellChatReport | null
) => {
  if (first === null || second === null) return first === second;
  return (
    first.expanded === second.expanded && first.fullWidth === second.fullWidth
  );
};

export const AppShellBodyContext = createContext<AppShellBodyContextValue>({
  isNorteUi: false,
  isCardLayout: false,
  chatSlot: null,
  bodyElement: null,
  reportChat: noop,
});

export const useAppShellBodyContext = () => useContext(AppShellBodyContext);
