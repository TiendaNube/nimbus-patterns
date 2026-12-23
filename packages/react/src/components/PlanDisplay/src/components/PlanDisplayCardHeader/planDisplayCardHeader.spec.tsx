import React from "react";
import { render, screen } from "@testing-library/react";

import { Text } from "@nimbus-ds/components";
import { PlanDisplayCardPrice } from "../PlanDisplayCardPrice";
import { PlanDisplayCardHeader } from "./PlanDisplayCardHeader";
import { PlanDisplayCardHeaderProps } from "./planDisplayCardHeader.types";

const bodyChildren = <div>Body content</div>;

const makeSut = (rest: Omit<PlanDisplayCardHeaderProps, "children">) => {
  render(
    <PlanDisplayCardHeader {...rest}>{bodyChildren}</PlanDisplayCardHeader>
  );
};

describe("GIVEN <PlanDisplayCardHeader />", () => {
  describe("WHEN rendered", () => {
    it("SHOULD render title, subtitle and children correctly", () => {
      makeSut({
        subtitle: "Subtitle",
        title: <Text>Title</Text>,
      });
      expect(screen.getByText("Body content")).toBeDefined();

      expect(screen.getByText("Subtitle")).toBeDefined();
      expect(screen.getByText("Title")).toBeDefined();
    });

    it("SHOULD render the tag slot when provided", () => {
      makeSut({
        subtitle: "Subtitle",
        title: <Text>Title</Text>,
        tag: <span>Plan actual</span>,
      });

      expect(screen.getByText("Plan actual")).toBeDefined();
      expect(screen.getByText("Subtitle")).toBeDefined();
    });

    it.each([
      ["without tag", undefined],
      ["with tag", <Text as="span">Plan actual</Text>],
    ])("SHOULD render the subtitle as a level 3 heading %s", (_, tag) => {
      makeSut({ subtitle: "Esencial", title: <Text>Title</Text>, tag });

      expect(
        screen.getByRole("heading", { name: "Esencial", level: 3 })
      ).toBeDefined();
    });

    it("SHOULD be the only heading when the title is a price", () => {
      makeSut({
        subtitle: "Esencial",
        title: <PlanDisplayCardPrice price="$24.999" />,
      });

      expect(screen.getAllByRole("heading")).toHaveLength(1);
    });
  });
});
