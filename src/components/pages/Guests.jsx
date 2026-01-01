import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Button from "@/components/atoms/Button";
import Badge from "@/components/atoms/Badge";
import ApperIcon from "@/components/ApperIcon";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import Modal from "@/components/molecules/Modal";
import SearchBar from "@/components/molecules/SearchBar";
import GuestForm from "@/components/organisms/GuestForm";
import guestService from "@/services/api/guestService";
import roomService from "@/services/api/roomService";

const Guests = () => {
  const [guests, setGuests] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterGuests();
  }, [guests, searchQuery]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [guestsData, roomsData] = await Promise.all([
        guestService.getAll(),
        roomService.getAll()
      ]);
      setGuests(guestsData);
      setRooms(roomsData);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to load guests");
    } finally {
      setLoading(false);
    }
  };

  const filterGuests = () => {
    if (!searchQuery.trim()) {
      setFilteredGuests(guests);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = guests.filter(
      (guest) =>
        guest.name?.toLowerCase().includes(query) ||
        guest.email?.toLowerCase().includes(query) ||
        guest.phone?.includes(query)
    );
    setFilteredGuests(filtered);
  };

  const handleCreateGuest = async (formData) => {
    try {
      await guestService.create(formData);
      toast.success("Guest added successfully");
      setIsModalOpen(false);
      setSelectedGuest(null);
      loadData();
    } catch (err) {
      toast.error("Failed to add guest");
    }
  };

  const handleUpdateGuest = async (formData) => {
    if (!selectedGuest) return;

    try {
      await guestService.update(selectedGuest.Id, formData);
      toast.success("Guest updated successfully");
      setIsModalOpen(false);
      setSelectedGuest(null);
      loadData();
    } catch (err) {
      toast.error("Failed to update guest");
    }
  };

  const handleEditGuest = (guest) => {
    setSelectedGuest(guest);
    setIsModalOpen(true);
  };

  const handleDeleteGuest = async (guestId) => {
    if (!window.confirm("Are you sure you want to delete this guest?")) {
      return;
    }

    try {
      await guestService.delete(guestId);
      toast.success("Guest deleted successfully");
      loadData();
    } catch (err) {
      toast.error("Failed to delete guest");
    }
  };

  const getRoomNumber = (roomId) => {
    if (!roomId) return null;
    const room = rooms.find((r) => r.Id === roomId);
    return room?.roomNumber;
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadData} />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-md font-display font-bold text-gray-900 mb-2">
            Guest Directory
          </h1>
          <p className="text-gray-600">
            Manage guest information and contact details
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setSelectedGuest(null);
            setIsModalOpen(true);
          }}
        >
          <ApperIcon name="Plus" size={20} />
          Add Guest
        </Button>
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-card p-6"
      >
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, email, or phone..."
        />
      </motion.div>

      {/* Guests Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-card overflow-hidden"
      >
        {filteredGuests.length === 0 ? (
          <Empty
            icon="Users"
            title="No guests found"
            message={
              searchQuery
                ? "No guests match your search criteria."
                : "Get started by adding your first guest."
            }
            action={
              !searchQuery
                ? {
                    label: "Add Guest",
                    icon: "Plus",
                    onClick: () => {
                      setSelectedGuest(null);
                      setIsModalOpen(true);
                    }
                  }
                : undefined
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Email
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Phone
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    ID Number
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Current Room
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredGuests.map((guest) => {
                  const roomNumber = getRoomNumber(guest.currentRoomId);
                  return (
                    <tr
                      key={guest.Id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">
                              {guest.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                                .slice(0, 2)}
                            </span>
                          </div>
                          <p className="font-medium text-gray-900">{guest.name}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-gray-900">{guest.email}</p>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-gray-900">{guest.phone}</p>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-gray-900">{guest.idNumber || "N/A"}</p>
                      </td>
                      <td className="py-4 px-6">
                        {roomNumber ? (
                          <Badge variant="occupied">Room {roomNumber}</Badge>
                        ) : (
                          <Badge variant="default">No Room</Badge>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEditGuest(guest)}
                          >
                            <ApperIcon name="Edit" size={16} />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleDeleteGuest(guest.Id)}
                          >
                            <ApperIcon name="Trash2" size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Guest Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedGuest(null);
        }}
        title={selectedGuest ? "Edit Guest" : "Add New Guest"}
        size="lg"
      >
        <GuestForm
          initialData={selectedGuest}
          onSubmit={selectedGuest ? handleUpdateGuest : handleCreateGuest}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedGuest(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default Guests;