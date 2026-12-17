import React from "react";
import { Box, Text } from "@nimbus-ds/components";
import { PlanDisplayBulletProps } from "./planDisplayBullet.types";

const PlanDisplayBullet: React.FC<PlanDisplayBulletProps> = ({
  icon,
  disabled,
  badge,
  children,
}) => (
  <Box display="flex" gap="2" alignItems="flex-start">
    {/* Keeps the icon on the first line of text: 2px centers a small (16px) icon in the
        20px line, so one-line bullets look the same as with `alignItems="center"`. */}
    <Box display="flex" flexShrink="0" paddingTop="0-5">
      <Text
        as="span"
        color={disabled ? "neutral-textDisabled" : "primary-interactive"}
      >
        {/* `as="span"`: a default Box renders a div, which is invalid nesting inside Text's span. */}
        <Box as="span" display="flex" alignItems="center">
          {icon}
        </Box>
      </Text>
    </Box>
    <Box flex="1" minWidth="0">
      {badge ? (
        <Text
          fontWeight="regular"
          color={disabled ? "neutral-textDisabled" : "neutral-textLow"}
        >
          {children}{" "}
          {/* Native span: Box drops `style`, so `vertical-align` would never apply on a Box. */}
          <span
            style={{
              display: "inline-flex",
              gap: "var(--nimbus-spacing-2)",
              verticalAlign: "middle",
            }}
          >
            {badge}
          </span>
        </Text>
      ) : (
        <Text
          fontWeight="regular"
          color={disabled ? "neutral-textDisabled" : "neutral-textLow"}
        >
          {children}
        </Text>
      )}
    </Box>
  </Box>
);

export { PlanDisplayBullet };
