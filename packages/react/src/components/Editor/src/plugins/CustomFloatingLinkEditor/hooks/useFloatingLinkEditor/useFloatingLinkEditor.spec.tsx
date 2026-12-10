/* eslint-disable no-script-url -- unsafe URLs are the test input */
import React from "react";
import { act, render } from "@testing-library/react";
import { $createLinkNode, LinkNode } from "@lexical/link";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  CLICK_COMMAND,
  LexicalEditor,
} from "lexical";

import { useFloatingLinkEditor } from "./useFloatingLinkEditor";

let editor: LexicalEditor;

const Harness: React.FC = () => {
  [editor] = useLexicalComposerContext();
  useFloatingLinkEditor();
  return null;
};

// Renders without the link sanitizer so the click handler is tested on its own.
const clickLink = async (url: string, modifiers: { metaKey?: boolean; ctrlKey?: boolean }) => {
  render(
    <LexicalComposer
      initialConfig={{
        namespace: "test",
        nodes: [LinkNode],
        onError: (error: Error) => {
          throw error;
        },
      }}
    >
      <RichTextPlugin
        contentEditable={<ContentEditable />}
        placeholder={null}
        ErrorBoundary={LexicalErrorBoundary}
      />
      <Harness />
    </LexicalComposer>
  );
  await act(async () => {
    editor.update(() => {
      const text = $createTextNode("link");
      const link = $createLinkNode(url).append(text);
      $getRoot().clear().append($createParagraphNode().append(link));
      text.select(1, 1);
    });
  });
  await act(async () => {
    editor.dispatchCommand(CLICK_COMMAND, new MouseEvent("click", modifiers));
  });
};

describe("GIVEN useFloatingLinkEditor", () => {
  let open: jest.SpyInstance;

  beforeEach(() => {
    open = jest.spyOn(window, "open").mockImplementation(() => null);
  });

  afterEach(() => open.mockRestore());

  it.each([{ metaKey: true }, { ctrlKey: true }])(
    "THEN should open safe links without opener access on %j click",
    async (modifiers) => {
      await clickLink("https://tiendanube.com", modifiers);
      expect(open).toHaveBeenCalledWith(
        "https://tiendanube.com",
        "_blank",
        "noopener,noreferrer"
      );
    }
  );

  it.each([
    "javascript:alert(1)",
    "java\tscript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
  ])("THEN should not open %j", async (url) => {
    await clickLink(url, { metaKey: true });
    expect(open).not.toHaveBeenCalled();
  });

  it("THEN should not open links on a plain click", async () => {
    await clickLink("https://tiendanube.com", {});
    expect(open).not.toHaveBeenCalled();
  });
});
