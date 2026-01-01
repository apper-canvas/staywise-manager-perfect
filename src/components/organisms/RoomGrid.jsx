import React from "react";
import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Badge from "@/components/atoms/Badge";
import { cn } from "@/utils/cn";

const RoomGrid = ({ rooms, onRoomClick, onStatusChange }) => {
  const getStatusColor = (status) => {
    const colors = {
      available: "from-success/20 to-green-600/20 border-success/30",
      occupied: "from-info/20 to-blue-600/20 border-info/30",
      cleaning: "from-warning/20 to-amber-600/20 border-warning/30",
      maintenance: "from-error/20 to-red-600/20 border-error/30"
    };
    return colors[status] || colors.available;
  };

  const getStatusIcon = (status) => {
    const icons = {
      available: "CheckCircle",
      occupied: "User",
      cleaning: "Loader",
      maintenance: "AlertTriangle"
    };
    return icons[status] || "Circle";
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {rooms.map((room, index) => (
        <motion.div
          key={room.Id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.03 }}
          onClick={() => onRoomClick(room)}
          className={cn(
            "relative bg-gradient-to-br border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg",
            getStatusColor(room.status)
          )}
        >
          <div className="flex flex-col items-center text-center space-y-2">
            <ApperIcon
              name={getStatusIcon(room.status)}
              size={24}
              className="text-gray-700"
            />
            <div className="font-display font-bold text-xl text-gray-900">
              {room.roomNumber}
            </div>
            <Badge variant={room.status}>
              {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
            </Badge>
            <p className="text-xs text-gray-600">{room.type}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default RoomGrid;