import React from "react";
import { render, screen } from "@testing-library/react";
import { Theme, ThemeProvider } from "@nimbus-ds/styles";

import { PlanDisplayCardPrice } from "./PlanDisplayCardPrice";
import { PlanDisplayCardPriceProps } from "./planDisplayCardPrice.types";

const makeSut = (rest: PlanDisplayCardPriceProps) => {
  render(<PlanDisplayCardPrice {...rest} />);
};

describe("GIVEN <PlanDisplayCardPrice />", () => {
  describe("WHEN rendered", () => {
    it("SHOULD render the price correctly", () => {
      makeSut({ price: "$999" });

      expect(screen.getByText("$999")).toBeDefined();
    });

    it("SHOULD render previousPrice, period and annualNote when provided", () => {
      makeSut({
        price: "$24.999",
        previousPrice: "$29.999",
        period: "/mes",
        annualNote: "$269.990/año",
      });

      expect(screen.getByText("$24.999")).toBeDefined();
      expect(screen.getByText("$29.999")).toBeDefined();
      expect(screen.getByText("/mes")).toBeDefined();
      expect(screen.getByText("$269.990/año")).toBeDefined();
    });

    it("SHOULD use the disabled text color on previousPrice without a theme provider", () => {
      makeSut({ price: "$24.999", previousPrice: "$29.999" });

      expect(screen.getByText("$29.999").outerHTML).toContain(
        "neutral-textDisabled"
      );
    });

    it.each<[Theme, string]>([
      ["base", "neutral-textDisabled"],
      ["next", "neutral-textDisabled"],
      ["next-norteui", "neutral-textLow"],
      ["dark", "neutral-textLow"],
      ["next-dark", "neutral-textLow"],
      ["next-norteui-dark", "neutral-textLow"],
    ])("SHOULD color previousPrice under %s with %s", (theme, color) => {
      render(
        <ThemeProvider theme={theme}>
          <PlanDisplayCardPrice price="$24.999" previousPrice="$29.999" />
        </ThemeProvider>
      );

      expect(screen.getByText("$29.999").outerHTML).toContain(color);
    });

    it("SHOULD let the price row wrap and keep each part whole", () => {
      makeSut({
        price: "$219.990",
        previousPrice: "$259.990",
        period: "+ IVA /mes",
      });

      const parts = ["$219.990", "$259.990", "+ IVA /mes"].map(
        (text) => screen.getByText(text).parentElement as HTMLElement
      );
      const row = parts[0].parentElement as HTMLElement;

      expect(row.className).toContain("flexWrap-wrap");
      parts.forEach((part) => {
        expect(part.parentElement).toBe(row);
        expect(part.className).toContain("flexShrink");
        expect(part.getAttribute("style")).toMatch(/--flexShrink[^:]*: 0;/);
      });
    });

    it("SHOULD NOT render previousPrice, period or annualNote when omitted", () => {
      makeSut({ price: "$999" });

      expect(screen.getByText("$999")).toBeDefined();
      expect(screen.queryByText("$29.999")).toBeNull();
      expect(screen.queryByText("/mes")).toBeNull();
      expect(screen.queryByText("$269.990/año")).toBeNull();
    });
  });
});
