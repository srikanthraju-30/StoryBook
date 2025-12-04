import type { Meta, StoryObj } from "@storybook/react";
import { ExportButton } from "./ExportButton";
import { Download, FileSpreadsheet, FileDown } from "lucide-react";

const meta: Meta<typeof ExportButton> = {
  title: "Components/ExportButton",
  component: ExportButton,
  tags: ["autodocs"],
  argTypes: {
    backgroundColor: { control: "color" },
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    primary: { control: "boolean" },
    icon: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof ExportButton>;

export const Default: Story = {
  args: {
    title: "Export",
    icon: Download,
    size: "medium",
    primary: false,
  },
};

export const Primary: Story = {
  args: {
    title: "Primary Export",
    icon: FileSpreadsheet,
    primary: true,
    size: "medium",
  },
};

export const Large: Story = {
  args: {
    title: "Export Large",
    icon: FileDown,
    size: "large",
  },
};

export const Small: Story = {
  args: {
    title: "Export Small",
    icon: Download,
    size: "small",
  },
};

export const CustomBackground: Story = {
  args: {
    title: "Custom BG",
    icon: FileSpreadsheet,
    backgroundColor: "#e0f7ff",
    size: "medium",
  },
};
