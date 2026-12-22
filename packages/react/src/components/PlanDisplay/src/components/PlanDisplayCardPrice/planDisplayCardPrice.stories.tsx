import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Box, Text } from "@nimbus-ds/components";
import { PlanDisplay } from "../../PlanDisplay";

const meta: Meta<typeof PlanDisplay.Price> = {
  title: "Patterns/PlanDisplay/PlanDisplay.Price",
  component: PlanDisplay.Price,
  argTypes: {
    annualNote: {
      control: { disable: true },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PlanDisplay.Price>;

export const base: Story = {
  args: {
    price: "$999",
    period: "/mes",
  },
};

export const withPreviousPrice: Story = {
  args: {
    price: "$24.999",
    previousPrice: "$29.999",
    period: "/mes",
  },
};

export const withAnnualNote: Story = {
  args: {
    price: "$24.999",
    previousPrice: "$29.999",
    period: "/mes",
    annualNote: (
      <>
        $269.990/año.{" "}
        <Text as="span" color="primary-textLow" fontSize="caption">
          Ahorra $30.000.
        </Text>
      </>
    ),
  },
};

/**
 * Long parts in a 225px `PlanDisplay.Card`, which leaves 193px for the row. Parts that do not fit
 * move to the next line, and a part longer than the row breaks into lines instead of being cut.
 */
export const longPriceInNarrowCard: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap="4" width="225px">
      <PlanDisplay.Card>
        <PlanDisplay.Header
          subtitle="Esencial"
          title={
            <PlanDisplay.Price
              price="$219.990"
              previousPrice="$259.990"
              period="+ IVA /mes"
            />
          }
        />
      </PlanDisplay.Card>
      <PlanDisplay.Card>
        <PlanDisplay.Header
          subtitle="Avanzado"
          title={
            <PlanDisplay.Price
              price="$219.990"
              period="IVA incluido y facturación mensual con descuento"
            />
          }
        />
      </PlanDisplay.Card>
      <PlanDisplay.Card>
        <PlanDisplay.Header
          subtitle="Evolución"
          title={<PlanDisplay.Price price="Consultar precio personalizado" />}
        />
      </PlanDisplay.Card>
    </Box>
  ),
};
