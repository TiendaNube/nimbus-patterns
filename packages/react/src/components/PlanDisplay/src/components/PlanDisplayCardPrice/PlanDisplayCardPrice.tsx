import React from "react";
import { Box, Text, Title } from "@nimbus-ds/components";
import { Theme, useTheme } from "@nimbus-ds/styles";
import { PlanDisplayCardPriceProps } from "./planDisplayCardPrice.types";

// Themes where `neutral-textDisabled` stays below 4.5:1 on the card background, so the
// previous price uses `neutral-textLow` instead.
const LOW_CONTRAST_THEMES: Theme[] = [
  "dark",
  "next-dark",
  "next-norteui",
  "next-norteui-dark",
];

const PlanDisplayCardPrice: React.FC<PlanDisplayCardPriceProps> = ({
  price,
  previousPrice,
  period,
  annualNote,
}) => {
  const { currentTheme } = useTheme();
  const previousPriceColor = LOW_CONTRAST_THEMES.includes(currentTheme)
    ? "neutral-textLow"
    : "neutral-textDisabled";

  return (
    <Box display="flex" flexDirection="column" gap="2">
      <Box display="flex" flexWrap="wrap" alignItems="center" gap="0-5">
        {/* Keeps the look of a title, but the heading of the card is the plan name. */}
        <Title as="h3" role="presentation" color="neutral-textHigh">
          {price}
        </Title>
        {previousPrice && (
          <Text
            as="span"
            fontSize="base"
            color={previousPriceColor}
            textDecoration="line-through"
          >
            {previousPrice}
          </Text>
        )}
        {period && (
          <Text as="span" color="neutral-textHigh">
            {period}
          </Text>
        )}
      </Box>
      {annualNote && (
        <Text as="p" fontSize="caption" color="neutral-textLow">
          {annualNote}
        </Text>
      )}
    </Box>
  );
};

export { PlanDisplayCardPrice };
