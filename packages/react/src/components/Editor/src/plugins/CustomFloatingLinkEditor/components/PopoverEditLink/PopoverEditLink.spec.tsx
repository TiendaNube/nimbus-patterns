/* eslint-disable no-script-url -- unsafe URLs are the test input */
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { TOGGLE_LINK_COMMAND } from "@lexical/link";

import { PopoverEditLink } from "./PopoverEditLink";

const mockDispatchCommand = jest.fn();

jest.mock("@lexical/react/LexicalComposerContext", () => ({
  useLexicalComposerContext: () => [{ dispatchCommand: mockDispatchCommand }],
}));

const handlePopover = jest.fn();

const makeSut = (linkUrl: string) =>
  render(<PopoverEditLink linkUrl={linkUrl} handlePopover={handlePopover} />);

// Buttons in preview mode: edit, remove. In edit mode: cancel, save.
const clickButton = (index: number) =>
  fireEvent.click(screen.getAllByRole("button")[index]);

const saveUrl = (url: string) => {
  clickButton(0);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: url } });
  clickButton(1);
};

describe("GIVEN <PopoverEditLink />", () => {
  beforeEach(() => jest.clearAllMocks());

  it("THEN should render a safe preview link", () => {
    makeSut("https://tiendanube.com");
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://tiendanube.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it.each([
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
  ])("THEN should not use %j as the preview href", (url) => {
    makeSut(url);
    expect(screen.getByRole("link")).toHaveAttribute("href", "about:blank");
  });

  it.each([
    "javascript:alert(1)",
    "JAVASCRIPT:alert('https://tiendanube.com')",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
    "   ",
  ])("THEN should not save %j and keep the form open", (url) => {
    makeSut("https://tiendanube.com");
    saveUrl(url);
    expect(mockDispatchCommand).not.toHaveBeenCalled();
    expect(handlePopover).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("THEN should save the trimmed URL", () => {
    makeSut("https://tiendanube.com");
    saveUrl("  https://nuvemshop.com.br  ");
    expect(mockDispatchCommand).toHaveBeenCalledWith(
      TOGGLE_LINK_COMMAND,
      "https://nuvemshop.com.br"
    );
    expect(handlePopover).toHaveBeenCalled();
  });

  it("THEN should restore the URL when editing is cancelled", () => {
    makeSut("https://tiendanube.com");
    clickButton(0);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "https://other.com" },
    });
    clickButton(0);
    clickButton(0);
    expect(screen.getByRole("textbox")).toHaveValue("https://tiendanube.com");
  });

  it("THEN should remove the link", () => {
    makeSut("https://tiendanube.com");
    clickButton(1);
    expect(mockDispatchCommand).toHaveBeenCalledWith(TOGGLE_LINK_COMMAND, null);
  });
});
