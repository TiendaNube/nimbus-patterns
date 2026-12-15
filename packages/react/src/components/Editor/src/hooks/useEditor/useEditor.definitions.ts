import { $getRoot, $insertNodes, LexicalEditor } from "lexical";
import { $generateNodesFromDOM } from "@lexical/html";

import { getSafeRel, sanitizeUrl } from "../../actions/Link/link.definitions";

export const parserDOM = new DOMParser();

// Loaded content is sanitized before it reaches the editor: `setEditorState`
// does not run node transforms, and the undo history must never hold a state
// with an unsafe link.
const sanitizeDOMLinks = (dom: Document) => {
  dom.querySelectorAll("a").forEach((anchor) => {
    anchor.setAttribute("href", sanitizeUrl(anchor.getAttribute("href") ?? ""));
    const rel = getSafeRel(
      anchor.getAttribute("target"),
      anchor.getAttribute("rel")
    );
    if (rel !== null) anchor.setAttribute("rel", rel);
  });
};

// `JSON.parse` calls the reviver for every object, however deeply nested.
const sanitizeJSONLink = (_key: string, node: any) => {
  if (node?.type !== "link" && node?.type !== "autolink") return node;
  return {
    ...node,
    url: sanitizeUrl(node.url),
    rel: getSafeRel(node.target, node.rel),
  };
};

export const setContentHTML = (editor: LexicalEditor, value: string) => {
  const dom = parserDOM.parseFromString(value, "text/html");
  sanitizeDOMLinks(dom);
  const nodes = $generateNodesFromDOM(editor, dom);
  $getRoot().select();
  $insertNodes(nodes);
};

export const setContentJSON = (editor: LexicalEditor, value: string) => {
  const state = editor.parseEditorState(JSON.parse(value, sanitizeJSONLink));
  editor.setEditorState(state);
};

export const isEmptyContent = () => {
  const root = $getRoot();
  return root?.getFirstChild?.()?.isEmpty() && root.getChildrenSize() === 1;
};
