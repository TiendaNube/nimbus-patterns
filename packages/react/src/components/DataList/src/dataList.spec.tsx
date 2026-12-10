import React from "react";
import { render, screen } from "@testing-library/react";

import { DataList } from "./DataList";
import { DataListProps } from "./dataList.types";
import { generateOrders, formatDate } from "./dataList.utils";

const bodyChildren = <div>Body content</div>;

const makeSut = (rest: Omit<DataListProps, "children">) => {
  render(
    <DataList {...rest} data-testid="data-list-element">
      {bodyChildren}
    </DataList>
  );
};

describe("GIVEN <DataList />", () => {
  describe("WHEN rendered", () => {
    it("THEN should render children correctly", () => {
      makeSut({});
      expect(screen.getByText("Body content")).toBeDefined();
    });

    it("THEN generateOrders and formatDate return deterministic sample rows", () => {
      const orders = generateOrders(3);
      expect(orders).toHaveLength(3);
      expect(orders[0].id).toBe(3);
      expect(orders[0].total).toMatch(/^R\$\d+\.\d{2}$/);
      expect(formatDate(orders[0].date)).toEqual(expect.any(String));
    });
  });
});
