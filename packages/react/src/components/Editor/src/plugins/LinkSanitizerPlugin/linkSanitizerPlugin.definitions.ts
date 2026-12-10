import { LinkNode } from "@lexical/link";

import { getSafeRel, sanitizeUrl } from "../../actions/Link/link.definitions";

// Only writes when a value differs, so the transform does not loop.
export const $sanitizeLinkNode = (node: LinkNode): void => {
  const url = node.getURL();
  const safeUrl = sanitizeUrl(url);
  if (url !== safeUrl) node.setURL(safeUrl);

  const rel = node.getRel();
  const safeRel = getSafeRel(node.getTarget(), rel);
  if ((rel ?? null) !== safeRel) node.setRel(safeRel as string);
};
