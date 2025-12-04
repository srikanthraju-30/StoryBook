import React from "react";
import { LucideIcon } from "lucide-react";
import "./export-button.css";

export interface ExportButtonProps {
  icon: LucideIcon;
  title: string;
  primary?: boolean;
  backgroundColor?: string;
  size?: "small" | "medium" | "large";
  onClick?: () => void;
  className?: string;
}

export function ExportButton({
  icon: Icon,
  title,
  primary = false,
  size = "medium",
  backgroundColor,
  className = "",
  ...props
}: ExportButtonProps) {
  const mode = primary ? "export-button--primary" : "export-button--secondary";

  return (
    <button
      type="button"
      className={[
        "export-button",
        `export-button--${size}`,
        mode,
        className,
      ].join(" ")}
      {...props}
    >
      <Icon className="export-button__icon" />
      <span className="export-button__label">{title}</span>

      <style jsx>{`
        button {
          background-color: ${backgroundColor};
        }
      `}</style>
    </button>
  );
}
