import React from "react";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const ErrorView = ({ message, onRetry }) => {
  return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md mx-auto px-4">
        <div className="w-20 h-20 bg-error/10 rounded-full flex items-center justify-center mx-auto">
          <ApperIcon name="AlertCircle" size={40} className="text-error" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-display font-semibold text-gray-900">
            Something went wrong
          </h3>
          <p className="text-gray-600">
            {message || "We encountered an error loading this data. Please try again."}
          </p>
        </div>
        {onRetry && (
          <Button onClick={onRetry} variant="primary">
            <ApperIcon name="RefreshCw" size={18} />
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
};

export default ErrorView;