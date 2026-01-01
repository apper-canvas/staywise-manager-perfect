import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { format } from "date-fns";
import Button from "@/components/atoms/Button";
import Badge from "@/components/atoms/Badge";
import ApperIcon from "@/components/ApperIcon";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";
import Modal from "@/components/molecules/Modal";
import SearchBar from "@/components/molecules/SearchBar";
import ReservationForm from "@/components/organisms/ReservationForm";
import reservationService from "@/services/api/reservationService";
import guestService from "@/services/api/guestService";
import roomService from "@/services/api/roomService";

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [filteredReservations, setFilteredReservations] = useState([]);
  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterReservations();
  }, [reservations, searchQuery, guests]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [reservationsData, guestsData, roomsData] = await Promise.all([
        reservationService.getAll(),
        guestService.getAll(),
        roomService.getAll()
      ]);
      setReservations(reservationsData);
      setGuests(guestsData);
      setRooms(roomsData);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  const filterReservations = () => {
    if (!searchQuery.trim()) {
      setFilteredReservations(reservations);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = reservations.filter((reservation) => {
      const guest = guests.find((g) => g.Id === reservation.guestId);
      const room = rooms.find((r) => r.Id === reservation.roomId);
      
      return (
        guest?.name?.toLowerCase().includes(query) ||
        room?.roomNumber?.toLowerCase().includes(query) ||
        reservation.status?.toLowerCase().includes(query)
      );
    });
    setFilteredReservations(filtered);
  };

  const handleCreateReservation = async (formData) => {
    try {
      await reservationService.create(formData);
      toast.success("Reservation created successfully");
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      toast.error("Failed to create reservation");
    }
  };

  const handleCheckIn = async (reservation) => {
    try {
      await reservationService.updateStatus(reservation.Id, "checked-in");
      await guestService.updateCurrentRoom(reservation.guestId, reservation.roomId);
      await roomService.updateStatus(reservation.roomId, "occupied");
      toast.success("Guest checked in successfully");
      loadData();
    } catch (err) {
      toast.error("Failed to check in guest");
    }
  };

  const handleCheckOut = async (reservation) => {
    try {
      await reservationService.updateStatus(reservation.Id, "completed");
      await guestService.updateCurrentRoom(reservation.guestId, null);
      await roomService.updateStatus(reservation.roomId, "cleaning");
      toast.success("Guest checked out successfully");
      loadData();
    } catch (err) {
      toast.error("Failed to check out guest");
    }
  };

  const handleCancelReservation = async (reservationId) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) {
      return;
    }

    try {
      await reservationService.updateStatus(reservationId, "cancelled");
      toast.success("Reservation cancelled successfully");
      loadData();
    } catch (err) {
      toast.error("Failed to cancel reservation");
    }
  };

  const getGuestName = (guestId) => {
    const guest = guests.find((g) => g.Id === guestId);
    return guest?.name || "Unknown Guest";
  };

  const getRoomNumber = (roomId) => {
    const room = rooms.find((r) => r.Id === roomId);
    return room?.roomNumber || "N/A";
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadData} />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-md font-display font-bold text-gray-900 mb-2">
            Reservations
          </h1>
          <p className="text-gray-600">
            Manage all hotel reservations and bookings
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <ApperIcon name="Plus" size={20} />
          New Reservation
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
          placeholder="Search by guest name, room number, or status..."
        />
      </motion.div>

      {/* Reservations Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-card overflow-hidden"
      >
        {filteredReservations.length === 0 ? (
          <Empty
            icon="Calendar"
            title="No reservations found"
            message={
              searchQuery
                ? "No reservations match your search criteria."
                : "Get started by creating your first reservation."
            }
            action={
              !searchQuery
                ? {
                    label: "Create Reservation",
                    icon: "Plus",
                    onClick: () => setIsModalOpen(true)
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
                    Guest
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Room
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Check-In
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Check-Out
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Guests
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Total
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600 text-sm">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map((reservation) => (
                  <tr
                    key={reservation.Id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <p className="font-medium text-gray-900">
                        {getGuestName(reservation.guestId)}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-900">
                        {getRoomNumber(reservation.roomId)}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-900">
                        {format(new Date(reservation.checkInDate), "MMM dd, yyyy")}
                      </p>
                      <p className="text-sm text-gray-500">
                        {format(new Date(reservation.checkInDate), "h:mm a")}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-900">
                        {format(new Date(reservation.checkOutDate), "MMM dd, yyyy")}
                      </p>
                      <p className="text-sm text-gray-500">
                        {format(new Date(reservation.checkOutDate), "h:mm a")}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-gray-900">{reservation.numberOfGuests}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-accent-600">
                        ${reservation.totalAmount}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <Badge variant={reservation.status}>
                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {reservation.status === "confirmed" && (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => handleCheckIn(reservation)}
                          >
                            <ApperIcon name="LogIn" size={16} />
                            Check In
                          </Button>
                        )}
                        {reservation.status === "checked-in" && (
                          <Button
                            size="sm"
                            variant="warning"
                            onClick={() => handleCheckOut(reservation)}
                          >
                            <ApperIcon name="LogOut" size={16} />
                            Check Out
                          </Button>
                        )}
                        {(reservation.status === "confirmed" || reservation.status === "checked-in") && (
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleCancelReservation(reservation.Id)}
                          >
                            <ApperIcon name="X" size={16} />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Create Reservation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Reservation"
        size="lg"
      >
        <ReservationForm
          onSubmit={handleCreateReservation}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Reservations;