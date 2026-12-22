import React from "react";
import { Box, Text, Title } from "@nimbus-ds/components";
import { PlanDisplayCardHeaderProps } from "./planDisplayCardHeader.types";

const PlanDisplayCardHeader: React.FC<PlanDisplayCardHeaderProps> = ({
  subtitle,
  title,
  tag,
  children,
}) => {
  // `Title` gives the heading semantics and `Text` the look: under the Norte UI themes the
  // bold weight of `Title` is lighter than the one of `Text`.
  const heading = (
    <Title as="h3" fontSize="4" lineHeight="5">
      <Text
        as="span"
        fontWeight="bold"
        fontSize="highlight"
        color="neutral-textHigh"
      >
        {subtitle}
      </Text>
    </Title>
  );

  return (
    <Box display="flex" flexDirection="column" gap="3">
      {tag ? (
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          gap="2"
        >
          {heading}
          {tag}
        </Box>
      ) : (
        heading
      )}
      {title}

      {children && <Box pb="4">{children}</Box>}
    </Box>
  );
};

export { PlanDisplayCardHeader };
