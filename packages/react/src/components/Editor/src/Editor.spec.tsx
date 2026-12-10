/* eslint-disable no-script-url -- unsafe URLs are the test input */
import React from "react";
import { act, render } from "@testing-library/react";
import { $createLinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import {
  $createParagraphNode,
  $createTextNode,
  $getRoot,
  LexicalEditor,
  UNDO_COMMAND,
} from "lexical";

import { Editor } from "./Editor";
import { EditorProps } from "./editor.types";

const UNSAFE_URLS = [
  "javascript:alert(1)",
  "JAVASCRIPT:alert('https://tiendanube.com')",
  "java\tscript:alert(1)",
  "data:text/html,<script>alert(1)</script>",
  "vbscript:msgbox(1)",
];

const toHTML = (url: string, attributes = "") =>
  `<p><a href="${url.replace(/</g, "&lt;")}" ${attributes}>link</a></p>`;

const toJSON = (url: string, type = "link", target: string | null = null) => {
  const base = { direction: "ltr", format: "", indent: 0, version: 1 };
  const text = {
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: "https://tiendanube.com",
    type: "text",
    version: 1,
  };
  const link = { ...base, type, url, target, rel: null, children: [text] };
  const paragraph = { ...base, type: "paragraph", children: [link] };
  return JSON.stringify({
    root: { ...base, type: "root", children: [paragraph] },
  });
};

const makeSut = async (props: EditorProps) => {
  const onChange = jest.fn();
  const { container } = render(<Editor onChange={onChange} {...props} />);
  await act(async () => Promise.resolve());
  const content = container.querySelector("[contenteditable]") as HTMLElement;
  const editor = (content as any).__lexicalEditor as LexicalEditor;
  const update = async (fn: () => void) => {
    await act(async () => {
      editor.update(fn);
    });
  };
  const getAnchor = () => content.querySelector("a") as HTMLAnchorElement;
  const exportJSON = () => JSON.stringify(editor.getEditorState().toJSON());
  return { editor, update, getAnchor, exportJSON, onChange };
};

// Changes the document so that `onChange` is called with the exported content.
const appendText = () => {
  $getRoot().append($createParagraphNode().append($createTextNode("more")));
};

describe("GIVEN <Editor /> links", () => {
  describe.each(UNSAFE_URLS)("WHEN loading %j", (url) => {
    it.each([
      ["html" as const, toHTML(url)],
      ["json" as const, toJSON(url)],
      ["json" as const, toJSON(url, "autolink")],
    ])("THEN should neutralize it in %s content", async (parser, value) => {
      const { getAnchor, exportJSON, update, onChange } = await makeSut({
        parser,
        value,
      });

      expect(getAnchor()?.getAttribute("href") ?? "about:blank").not.toMatch(
        /^\s*(javascript|data|vbscript):/i
      );
      expect(exportJSON()).not.toMatch(/(javascript|data|vbscript):/i);

      await update(appendText);

      expect(onChange).toHaveBeenCalled();
      expect(onChange.mock.calls.at(-1)[0]).not.toMatch(
        /(javascript|data|vbscript):/i
      );
    });
  });

  it.each([
    ["html" as const, toHTML("https://tiendanube.com")],
    ["json" as const, toJSON("https://tiendanube.com")],
  ])("THEN should keep safe links in %s content", async (parser, value) => {
    const { getAnchor } = await makeSut({ parser, value });
    expect(getAnchor()).toHaveAttribute("href", "https://tiendanube.com");
  });

  it.each([
    ["html" as const, toHTML("https://tiendanube.com", 'target="_blank"')],
    ["json" as const, toJSON("https://tiendanube.com", "link", "_blank")],
  ])(
    "THEN should protect new tab links in %s content",
    async (parser, value) => {
      const { getAnchor } = await makeSut({ parser, value });
      expect(getAnchor()).toHaveAttribute("rel", "noopener noreferrer");
    }
  );

  it("THEN should sanitize links created or changed at runtime", async () => {
    const { update, getAnchor, exportJSON } = await makeSut({});

    await update(() => {
      const link = $createLinkNode("javascript:alert(1)", {
        target: "_blank",
      }).append($createTextNode("link"));
      $getRoot().clear().append($createParagraphNode().append(link));
    });
    expect(getAnchor()).toHaveAttribute("href", "about:blank");
    expect(getAnchor()).toHaveAttribute("rel", "noopener noreferrer");

    // Updating an existing node goes through `LinkNode.updateDOM`.
    await update(() => {
      const link = $getRoot().getFirstChild() as any;
      link.getFirstChild().setURL("data:text/html,x");
    });
    expect(getAnchor()).toHaveAttribute("href", "about:blank");
    expect(exportJSON()).not.toMatch(/(javascript|data):/);
  });

  it("THEN should sanitize the object payload of TOGGLE_LINK_COMMAND", async () => {
    const { editor, update, exportJSON } = await makeSut({});
    await update(() => {
      const text = $createTextNode("link");
      $getRoot().clear().append($createParagraphNode().append(text));
      text.select(0, 4);
    });
    await act(async () => {
      editor.dispatchCommand(TOGGLE_LINK_COMMAND, {
        url: "javascript:alert(1)",
      });
    });
    expect(exportJSON()).toContain('"url":"about:blank"');
    expect(exportJSON()).not.toContain("javascript:");
  });

  it("THEN should not restore an unsafe link on undo", async () => {
    const { editor, update, exportJSON } = await makeSut({
      value: toJSON("javascript:alert(1)"),
    });
    await update(appendText);
    await act(async () => {
      editor.dispatchCommand(UNDO_COMMAND, undefined);
    });
    expect(exportJSON()).not.toContain("javascript:");
  });

  const typeText = async (value: string) => {
    const sut = await makeSut({});
    await sut.update(() => {
      $getRoot()
        .clear()
        .append($createParagraphNode().append($createTextNode(value)));
    });
    return sut;
  };

  it("THEN should not auto link a javascript URL", async () => {
    const { getAnchor, exportJSON } = await typeText(
      "javascript:alert(1)//https://tiendanube.com "
    );
    expect(getAnchor()?.getAttribute("href") ?? "").not.toContain(
      "javascript:"
    );
    expect(exportJSON()).not.toContain('"url":"javascript:');
  });

  it.each([
    ["see: www.tiendanube.com ", "www.tiendanube.com"],
    ["www.tiendanube.com:8080 ", "https://www.tiendanube.com:8080"],
  ])("THEN should auto link %j safely", async (value, url) => {
    const { getAnchor, exportJSON } = await typeText(value);
    expect(getAnchor()).not.toBeNull();
    expect(getAnchor()).toHaveAttribute("href", url);
    expect(exportJSON()).toContain(`"url":"${url}"`);
  });
});
