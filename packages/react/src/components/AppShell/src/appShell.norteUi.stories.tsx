import React, { useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Box, Button, Text, Title } from "@nimbus-ds/components";
import { SideModal } from "@nimbus-ds/sidemodal";

import { AppShell } from "./AppShell";

interface NorteUiStoryArgs {
  withMenu: boolean;
  menuExpanded: boolean;
  chatOpen: boolean;
  chatExpanded: boolean;
  collapsedWidth: string;
  chatMinWidth: string;
  withHandle: boolean;
  nestedChat: boolean;
}

const meta: Meta<NorteUiStoryArgs> = {
  title: "Patterns/AppShell/Norte UI",
  parameters: { nimbusTheme: "next-norteui" },
  args: {
    withMenu: true,
    menuExpanded: true,
    chatOpen: true,
    chatExpanded: false,
    collapsedWidth: "",
    chatMinWidth: "",
    withHandle: false,
    nestedChat: false,
  },
};

export default meta;
type Story = StoryObj<NorteUiStoryArgs>;

const menu = (
  <Box
    as="nav"
    data-testid="menu"
    height="100%"
    padding="4"
    display="flex"
    flexDirection="column"
    gap="2"
  >
    <Text fontWeight="bold">Menu</Text>
    <Text>Orders</Text>
    <Text>Products</Text>
    <Text>Customers</Text>
  </Box>
);

const rows = Array.from({ length: 40 }, (_, index) => index + 1);

const PageContent: React.FC = () => (
  <Box data-testid="page" flex="1" padding="4" minWidth="0">
    <Title as="h1">Orders</Title>
    <Box display="flex" flexDirection="column" gap="2" mt="4">
      <input data-testid="page-input" aria-label="Page field" />
      {rows.map((row) => (
        <Box
          key={row}
          padding="3"
          borderRadius="2"
          backgroundColor="neutral-surface"
        >
          <Text>Order #{row}</Text>
        </Box>
      ))}
    </Box>
  </Box>
);

const ChatContent: React.FC = () => (
  <Box
    data-testid="chat-content"
    height="100%"
    padding="4"
    display="flex"
    flexDirection="column"
    gap="2"
  >
    <Text fontWeight="bold">Assistant</Text>
    <input data-testid="chat-input" aria-label="Chat field" />
    <Button>Send</Button>
  </Box>
);

const handle = (
  <button
    type="button"
    data-testid="resize-handle"
    aria-label="Resize chat"
    style={{
      width: 4,
      padding: 0,
      border: 0,
      borderRadius: 2,
      cursor: "col-resize",
      background: "var(--nimbus-colors-neutral-surfaceHighlight)",
    }}
  />
);

/**
 * Card layout under a Norte UI theme. The controls cover the menu, the chat
 * (open, expanded, width, resize handle) and a chat nested in a consumer
 * wrapper placed before the page content.
 */
export const CardLayout: Story = {
  render: ({
    withMenu,
    menuExpanded,
    chatOpen,
    chatExpanded,
    collapsedWidth,
    chatMinWidth,
    withHandle,
    nestedChat,
  }) => {
    const chat = chatOpen && (
      <AppShell.Chat
        data-testid="chat"
        expanded={chatExpanded}
        collapsedWidth={collapsedWidth || undefined}
        {...(chatMinWidth ? { minWidth: chatMinWidth } : {})}
        resizeHandle={withHandle ? handle : undefined}
      >
        <ChatContent />
      </AppShell.Chat>
    );
    return (
      <AppShell
        menu={withMenu ? menu : undefined}
        menuExpanded={menuExpanded}
        data-testid="app-shell"
      >
        <AppShell.Header rightSlot={<Text>Account</Text>} />
        <AppShell.Body data-testid="body">
          {nestedChat && <div data-testid="consumer-wrapper">{chat}</div>}
          <PageContent />
          {!nestedChat && chat}
        </AppShell.Body>
      </AppShell>
    );
  },
};

type RootCase = "positioned" | "staticInPositionedWrapper" | "static";

/**
 * Overlay anchoring is the consumer's choice: the SideModal follows the
 * scrolled content only when the containing block of its `root` is inside
 * the content card.
 */
export const SideModalRoots: StoryObj<{ rootCase: RootCase }> = {
  args: { rootCase: "positioned" },
  argTypes: {
    rootCase: {
      control: "radio",
      options: ["positioned", "staticInPositionedWrapper", "static"],
    },
  },
  render: ({ rootCase }) => {
    const [root, setRoot] = useState<HTMLDivElement | null>(null);
    const [open, setOpen] = useState(false);
    const opener = useRef<HTMLButtonElement>(null);
    return (
      <AppShell menu={menu}>
        <AppShell.Header rightSlot={<Text>Account</Text>} />
        <AppShell.Body data-testid="body">
          <div
            data-testid="root-wrapper"
            style={{
              flex: 1,
              minWidth: 0,
              position:
                rootCase === "staticInPositionedWrapper"
                  ? "relative"
                  : "static",
            }}
          >
            <div
              ref={setRoot}
              data-testid="root"
              style={{
                position: rootCase === "positioned" ? "relative" : "static",
              }}
            >
              <Box padding="4">
                <Button
                  ref={opener}
                  data-testid="open-modal"
                  onClick={() => setOpen(true)}
                >
                  Open side modal
                </Button>
              </Box>
              <PageContent />
              <SideModal
                open={open}
                onRemove={() => setOpen(false)}
                root={root}
                title="Details"
              >
                <Text data-testid="modal-content">Side modal content</Text>
              </SideModal>
            </div>
          </div>
        </AppShell.Body>
      </AppShell>
    );
  },
};
