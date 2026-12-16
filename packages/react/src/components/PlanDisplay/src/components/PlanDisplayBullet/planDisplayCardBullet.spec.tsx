import React from "react";
import { render, screen } from "@testing-library/react";

import { PlanDisplayBullet } from "./PlanDisplayBullet";
import { PlanDisplayBulletProps } from "./planDisplayBullet.types";

const icon = <div data-testid="icon-id">Icon</div>;

const makeSut = (rest: PlanDisplayBulletProps) =>
  render(<PlanDisplayBullet {...rest} />);

// jsdom does no layout, so the position of the icon cannot be measured here. What is asserted
// is the CSS it depends on.
const getParts = (container: HTMLElement) => {
  const row = container.firstElementChild as HTMLElement;
  const [iconSlot, textSlot] = Array.from(row.children) as HTMLElement[];
  return { row, iconSlot, textSlot };
};

describe("GIVEN <PlanDisplayBullet />", () => {
  describe("WHEN rendered", () => {
    it("SHOULD render children correctly", () => {
      makeSut({
        icon,
        disabled: false,
        children: "Plan display bullet",
      });

      expect(screen.getByText("Plan display bullet")).toBeDefined();
      expect(screen.getByTestId("icon-id")).toBeDefined();
    });

    it('SHOULD use the disabled text color on icon and text when "disabled" is true', () => {
      const { container } = makeSut({
        icon,
        disabled: true,
        children: "Plan display bullet",
      });
      const { iconSlot, textSlot } = getParts(container);

      [iconSlot, textSlot].forEach((slot) => {
        expect(slot.innerHTML).toContain("neutral-textDisabled");
        expect(slot.innerHTML).not.toContain("neutral-interactive");
      });
    });

    it.each([
      ["without badge", {}],
      ["with badge", { badge: <span>Nuevo</span> }],
      ["disabled", { disabled: true }],
      ["disabled with badge", { disabled: true, badge: <span>Nuevo</span> }],
    ])(
      "SHOULD keep the icon on the first line and let the text fill the row %s",
      (_, props) => {
        const { container } = makeSut({
          icon,
          children: "Plan display bullet",
          ...props,
        });
        const { row, iconSlot, textSlot } = getParts(container);
        const getStyle = (element: HTMLElement) =>
          element.getAttribute("style");

        expect(row.className).toContain("alignItems-flex-start");
        expect(getStyle(iconSlot)).toMatch(/flexShrink[^;]*:\s*0/);
        expect(getStyle(iconSlot)).toMatch(
          /paddingTop[^;]*:\s*var\(--nimbus-spacing-0-5\)/
        );
        expect(getStyle(textSlot)).toMatch(/flex-[^;]*:\s*1/);
        expect(getStyle(textSlot)).toMatch(/minWidth[^;]*:\s*0/);
      }
    );

    it("SHOULD render the badge slot when provided", () => {
      makeSut({
        icon,
        children: "Plan display bullet",
        badge: <span data-testid="badge-id">Nuevo</span>,
      });

      expect(screen.getByText("Plan display bullet")).toBeDefined();
      expect(screen.getByTestId("badge-id")).toBeDefined();
    });
  });
});
