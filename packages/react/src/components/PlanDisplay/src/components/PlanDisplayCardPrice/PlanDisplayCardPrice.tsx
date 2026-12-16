import React from "react";
import { Box, Text, Title } from "@nimbus-ds/components";
import { Theme, useTheme } from "@nimbus-ds/styles";
import { PlanDisplayCardPriceProps } from "./planDisplayCardPrice.types";

// `neutral-textDisabled` stays below 4.5:1 on the dark backgrounds, so dark themes use the
// next text color up.
const DARK_THEMES: Theme[] = ["dark", "next-dark", "next-norteui-dark"];

const PlanDisplayCardPrice: React.FC<PlanDisplayCardPriceProps> = ({
  price,
  previousPrice,
  period,
  annualNote,
}) => {
  const { currentTheme } = useTheme();
  const isDark = DARK_THEMES.includes(currentTheme);

  return (
    <Box display="flex" flexDirection="column" gap="2">
      <Box display="flex" alignItems="center" gap="0-5">
        <Title as="h3" color="neutral-textHigh">
          {price}
        </Title>
        {previousPrice && (
          <Text
            as="span"
            fontSize="base"
            color={isDark ? "neutral-textLow" : "neutral-textDisabled"}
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
