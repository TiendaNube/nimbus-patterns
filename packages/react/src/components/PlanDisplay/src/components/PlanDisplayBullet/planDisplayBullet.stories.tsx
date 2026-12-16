import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Tag } from "@nimbus-ds/components";
import { CheckIcon, CloseIcon, TiendanubeIcon } from "@nimbus-ds/icons";
import { PlanDisplay } from "../../PlanDisplay";

const meta: Meta<typeof PlanDisplay.Bullet> = {
  title: "Patterns/PlanDisplay/PlanDisplay.Bullet",
  component: PlanDisplay.Bullet,
  argTypes: {
    children: {
      control: { type: "text" },
    },
    icon: {
      control: { disable: true },
    },
  },
  render: (args) => <PlanDisplay.Bullet {...args} icon={<TiendanubeIcon />} />,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PlanDisplay.Bullet>;

export const base: Story = {
  args: {
    children: "Plan display bullet",
  },
};

const TEXTS = [
  "Dominio propio",
  "Campos personalizados en productos y órdenes",
  "Soporte prioritario por chat, correo y teléfono todos los días",
];

const renderBullets = (disabled: boolean, badge?: React.ReactNode) =>
  TEXTS.map((text) => (
    <PlanDisplay.Bullet
      key={text}
      icon={disabled ? <CloseIcon /> : <CheckIcon size="small" />}
      disabled={disabled}
      badge={badge}
    >
      {text}
    </PlanDisplay.Bullet>
  ));

/**
 * One, two and three line texts in 225px cards, with and without badge, included and disabled.
 * The icon stays on the first line, whatever the length of the text.
 */
export const textLengths: Story = {
  render: () => (
    <PlanDisplay gridTemplateColumns="repeat(auto-fit, 225px)">
      <PlanDisplay.Card>
        <PlanDisplay.Header subtitle="Sin badge" title={null} />
        <PlanDisplay.Content>
          {renderBullets(false)}
          {renderBullets(true)}
        </PlanDisplay.Content>
      </PlanDisplay.Card>
      <PlanDisplay.Card>
        <PlanDisplay.Header subtitle="Con badge" title={null} />
        <PlanDisplay.Content>
          {renderBullets(false, <Tag appearance="primary">Nuevo</Tag>)}
          {renderBullets(true, <Tag appearance="neutral">Pronto</Tag>)}
        </PlanDisplay.Content>
      </PlanDisplay.Card>
      <PlanDisplay.Card gradient>
        <PlanDisplay.Header subtitle="Con gradient" title={null} />
        <PlanDisplay.Content>
          {renderBullets(true)}
          {renderBullets(false)}
        </PlanDisplay.Content>
      </PlanDisplay.Card>
    </PlanDisplay>
  ),
};
