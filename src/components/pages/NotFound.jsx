import React from "react";
import { useNavigate } from "react-router-dom";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-2xl mx-auto">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full mb-6">
            <ApperIcon name="Hotel" size={48} className="text-white" />
          </div>
          <h1 className="text-display-lg font-display font-bold text-gray-900">
            404
          </h1>
          <h2 className="text-display-sm font-display font-semibold text-gray-700">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" onClick={() => navigate("/")}>
            <ApperIcon name="Home" size={20} />
            Back to Dashboard
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ApperIcon name="ArrowLeft" size={20} />
            Go Back
          </Button>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Need help? Contact your system administrator.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;