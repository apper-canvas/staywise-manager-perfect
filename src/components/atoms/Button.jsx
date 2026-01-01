import React, { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Button = forwardRef(
  ({ children, className, variant = "primary", size = "md", disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 focus:ring-primary-500 shadow-sm hover:shadow-md active:scale-[0.98]",
      secondary:
        "bg-gradient-to-r from-secondary-500 to-secondary-600 text-white hover:from-secondary-600 hover:to-secondary-700 focus:ring-secondary-500 shadow-sm hover:shadow-md active:scale-[0.98]",
      accent:
        "bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-600 hover:to-accent-700 focus:ring-accent-500 shadow-sm hover:shadow-md active:scale-[0.98]",
      outline:
        "border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500 active:scale-[0.98]",
      ghost:
        "text-primary-600 hover:bg-primary-50 focus:ring-primary-500 active:scale-[0.98]",
      danger:
        "bg-gradient-to-r from-error to-red-700 text-white hover:from-red-700 hover:to-red-800 focus:ring-error shadow-sm hover:shadow-md active:scale-[0.98]",
      success:
        "bg-gradient-to-r from-success to-green-700 text-white hover:from-green-700 hover:to-green-800 focus:ring-success shadow-sm hover:shadow-md active:scale-[0.98]"
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg"
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;