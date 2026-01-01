import React from "react";
import { cn } from "@/utils/cn";

const Badge = ({ children, variant = "default", className }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    available: "bg-green-100 text-green-800",
    occupied: "bg-blue-100 text-blue-800",
    cleaning: "bg-yellow-100 text-yellow-800",
    maintenance: "bg-red-100 text-red-800",
    confirmed: "bg-blue-100 text-blue-800",
    "checked-in": "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;