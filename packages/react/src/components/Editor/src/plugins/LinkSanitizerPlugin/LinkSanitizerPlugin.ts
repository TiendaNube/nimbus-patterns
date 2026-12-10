import React, { useEffect } from "react";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { mergeRegister } from "@lexical/utils";

import { $sanitizeLinkNode } from "./linkSanitizerPlugin.definitions";

/**
 * Sanitizes every link node created or changed in the editor, whatever its
 * origin: commands, paste or programmatic updates.
 */
const LinkSanitizerPlugin: React.FC = () => {
  const [editor] = useLexicalComposerContext();

  useEffect(
    () =>
      mergeRegister(
        editor.registerNodeTransform(LinkNode, $sanitizeLinkNode),
        editor.registerNodeTransform(AutoLinkNode, $sanitizeLinkNode)
      ),
    [editor]
  );

  return null;
};

export { LinkSanitizerPlugin };
