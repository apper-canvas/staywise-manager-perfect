import React from "react";
import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import { cn } from "@/utils/cn";

const StatCard = ({ title, value, icon, trend, accentColor = "primary" }) => {
  const accentColors = {
    primary: "from-primary-500 to-primary-600",
    accent: "from-accent-500 to-accent-600",
    success: "from-success to-green-700",
    warning: "from-warning to-amber-600",
    error: "from-error to-red-700"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-200"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <div
          className={cn(
            "w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center",
            accentColors[accentColor]
          )}
        >
          <ApperIcon name={icon} size={24} className="text-white" />
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-display-sm font-display font-bold text-gray-900">
          {value}
        </p>
        {trend && (
          <p
            className={cn(
              "text-sm font-medium flex items-center gap-1",
              trend.direction === "up" ? "text-success" : "text-error"
            )}
          >
            <ApperIcon
              name={trend.direction === "up" ? "TrendingUp" : "TrendingDown"}
              size={16}
            />
            {trend.value}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;