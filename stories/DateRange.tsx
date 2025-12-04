"use client";

import React from "react";
import { Calendar } from "lucide-react";
import "./date-range-display.css";

export interface DateRangeDisplayProps {
  /** Start and end dates */
  range: [Date | null, Date | null];

  /** Highlight the component like primary style? */
  primary?: boolean;

  /** Override background color */
  backgroundColor?: string;

  /** Size of the component */
  size?: "small" | "medium" | "large";

  /** Click handler to open date picker */
  onClick?: () => void;

  className?: string;
}

/**
 * Storybook-style DateRangeDisplay Component
 */
export const DateRangeDisplay = ({
  range,
  primary = false,
  backgroundColor,
  size = "medium",
  onClick,
  className = "",
  ...props
}: DateRangeDisplayProps) => {
  const [start, end] = range;

  const format = (date: Date | null) =>
    date ? date.toLocaleDateString() : null;

  const mode = primary ? "date-range--primary" : "date-range--secondary";

  return (
    <button
      type="button"
      onClick={onClick}
      className={["date-range", `date-range--${size}`, mode, className].join(
        " "
      )}
      {...props}
    >
      <Calendar size={16} className="date-range__icon" />

      <span className="date-range__text">{format(start) || "Start Date"}</span>

      <span className="date-range__dash">–</span>

      <span className="date-range__text">{format(end) || "End Date"}</span>

      <style jsx>{`
        button {
          background-color: ${backgroundColor};
        }
      `}</style>
    </button>
  );
};
