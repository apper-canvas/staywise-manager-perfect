import React from "react";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const Empty = ({ icon, title, message, action }) => {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md mx-auto px-4">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto">
          <ApperIcon name={icon || "Inbox"} size={40} className="text-primary-600" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-display font-semibold text-gray-900">
            {title || "No data available"}
          </h3>
          <p className="text-gray-600">
            {message || "Get started by creating your first item."}
          </p>
        </div>
        {action && (
          <Button onClick={action.onClick} variant="primary">
            <ApperIcon name={action.icon || "Plus"} size={18} />
            {action.label}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Empty;