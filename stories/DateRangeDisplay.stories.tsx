import type { Meta, StoryObj } from "@storybook/react";
import { DateRangeDisplay } from "./DateRange";

// Helper dates for stories
const today = new Date();
const nextWeek = new Date();
nextWeek.setDate(today.getDate() + 7);

const meta: Meta<typeof DateRangeDisplay> = {
  title: "Components/DateRangeDisplay",
  component: DateRangeDisplay,
  tags: ["autodocs"],
  argTypes: {
    backgroundColor: { control: "color" },
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    primary: { control: "boolean" },
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof DateRangeDisplay>;

export const Default: Story = {
  args: {
    range: [null, null],
    size: "medium",
    primary: false,
  },
};

export const WithDates: Story = {
  args: {
    range: [today, nextWeek],
    size: "medium",
    primary: false,
  },
};

export const Primary: Story = {
  args: {
    range: [today, nextWeek],
    primary: true,
    size: "medium",
  },
};

export const Small: Story = {
  args: {
    range: [today, nextWeek],
    size: "small",
  },
};

export const Large: Story = {
  args: {
    range: [today, nextWeek],
    size: "large",
  },
};

export const CustomBackground: Story = {
  args: {
    range: [today, nextWeek],
    backgroundColor: "#e8f7ff",
    size: "medium",
  },
};
