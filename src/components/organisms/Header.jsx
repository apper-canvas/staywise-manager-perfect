import React from "react";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuClick}
              className="lg:hidden"
            >
              <ApperIcon name="Menu" size={24} />
            </Button>
            <div className="flex items-center gap-3 lg:hidden">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <ApperIcon name="Hotel" size={18} className="text-white" />
              </div>
              <h1 className="text-lg font-display font-bold text-gray-900">
                Staywise Manager
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <ApperIcon name="Bell" size={20} />
            </Button>
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <ApperIcon name="Settings" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;