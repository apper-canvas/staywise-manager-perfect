import React, { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Select = forwardRef(
  ({ className, children, error, ...props }, ref) => {
    return (
      <select
        className={cn(
          "w-full px-4 py-2.5 bg-white border rounded-lg transition-all duration-200",
          "text-gray-900 placeholder:text-gray-400",
          "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
          error
            ? "border-error focus:ring-error"
            : "border-gray-300 hover:border-gray-400",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";

export default Select;