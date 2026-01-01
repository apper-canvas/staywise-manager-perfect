import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Button from "@/components/atoms/Button";
import Select from "@/components/atoms/Select";
import ApperIcon from "@/components/ApperIcon";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import RoomGrid from "@/components/organisms/RoomGrid";
import Modal from "@/components/molecules/Modal";
import Badge from "@/components/atoms/Badge";
import roomService from "@/services/api/roomService";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadRooms();
  }, []);

  useEffect(() => {
    filterRooms();
  }, [rooms, statusFilter]);

  const loadRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await roomService.getAll();
      setRooms(data);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to load rooms");
    } finally {
      setLoading(false);
    }
  };

  const filterRooms = () => {
    if (statusFilter === "all") {
      setFilteredRooms(rooms);
    } else {
      setFilteredRooms(rooms.filter((r) => r.status === statusFilter));
    }
  };

  const handleRoomClick = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedRoom) return;

    try {
      await roomService.updateStatus(selectedRoom.Id, newStatus);
      toast.success("Room status updated successfully");
      setIsModalOpen(false);
      loadRooms();
    } catch (err) {
      toast.error("Failed to update room status");
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadRooms} />;

  const statusCounts = {
    all: rooms.length,
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    cleaning: rooms.filter((r) => r.status === "cleaning").length,
    maintenance: rooms.filter((r) => r.status === "maintenance").length
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-md font-display font-bold text-gray-900 mb-2">
            Room Management
          </h1>
          <p className="text-gray-600">
            Monitor and manage room availability and status
          </p>
        </div>
      </div>

      {/* Status Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-card p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-64"
            >
              <option value="all">All Rooms ({statusCounts.all})</option>
              <option value="available">Available ({statusCounts.available})</option>
              <option value="occupied">Occupied ({statusCounts.occupied})</option>
              <option value="cleaning">Cleaning ({statusCounts.cleaning})</option>
              <option value="maintenance">Maintenance ({statusCounts.maintenance})</option>
            </Select>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-br from-success/50 to-green-600/50 rounded"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-br from-info/50 to-blue-600/50 rounded"></div>
              <span className="text-sm text-gray-600">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-br from-warning/50 to-amber-600/50 rounded"></div>
              <span className="text-sm text-gray-600">Cleaning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-br from-error/50 to-red-600/50 rounded"></div>
              <span className="text-sm text-gray-600">Maintenance</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Room Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {filteredRooms.length === 0 ? (
          <Empty
            icon="DoorOpen"
            title="No rooms found"
            message={`No rooms with status "${statusFilter}" at the moment.`}
          />
        ) : (
          <RoomGrid
            rooms={filteredRooms}
            onRoomClick={handleRoomClick}
          />
        )}
      </motion.div>

      {/* Room Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Room Details"
        size="md"
      >
        {selectedRoom && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-display font-bold text-gray-900">
                  Room {selectedRoom.roomNumber}
                </h3>
                <p className="text-gray-600">{selectedRoom.type}</p>
              </div>
              <Badge variant={selectedRoom.status}>
                {selectedRoom.status.charAt(0).toUpperCase() + selectedRoom.status.slice(1)}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Floor</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedRoom.floor}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Capacity</p>
                <p className="text-lg font-semibold text-gray-900">
                  {selectedRoom.capacity} {selectedRoom.capacity === 1 ? "Guest" : "Guests"}
                </p>
              </div>
              <div className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-lg p-4 col-span-2">
                <p className="text-sm text-accent-700 mb-1">Price Per Night</p>
                <p className="text-2xl font-display font-bold text-accent-700">
                  ${selectedRoom.pricePerNight}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Amenities</p>
              <div className="flex flex-wrap gap-2">
                {selectedRoom.amenities?.map((amenity, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">
                Change Room Status
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={selectedRoom.status === "available" ? "success" : "outline"}
                  onClick={() => handleStatusChange("available")}
                  disabled={selectedRoom.status === "available"}
                >
                  <ApperIcon name="CheckCircle" size={18} />
                  Available
                </Button>
                <Button
                  variant={selectedRoom.status === "occupied" ? "primary" : "outline"}
                  onClick={() => handleStatusChange("occupied")}
                  disabled={selectedRoom.status === "occupied"}
                >
                  <ApperIcon name="User" size={18} />
                  Occupied
                </Button>
                <Button
                  variant={selectedRoom.status === "cleaning" ? "accent" : "outline"}
                  onClick={() => handleStatusChange("cleaning")}
                  disabled={selectedRoom.status === "cleaning"}
                >
                  <ApperIcon name="Loader" size={18} />
                  Cleaning
                </Button>
                <Button
                  variant={selectedRoom.status === "maintenance" ? "danger" : "outline"}
                  onClick={() => handleStatusChange("maintenance")}
                  disabled={selectedRoom.status === "maintenance"}
                >
                  <ApperIcon name="AlertTriangle" size={18} />
                  Maintenance
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Rooms;