import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import StatCard from "@/components/molecules/StatCard";
import Button from "@/components/atoms/Button";
import Badge from "@/components/atoms/Badge";
import ApperIcon from "@/components/ApperIcon";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import roomService from "@/services/api/roomService";
import reservationService from "@/services/api/reservationService";
import guestService from "@/services/api/guestService";
import { format } from "date-fns";

const Dashboard = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [roomsData, reservationsData, guestsData] = await Promise.all([
        roomService.getAll(),
        reservationService.getAll(),
        guestService.getAll()
      ]);
      setRooms(roomsData);
      setReservations(reservationsData);
      setGuests(guestsData);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadDashboardData} />;

  const availableRooms = rooms.filter((r) => r.status === "available").length;
  const occupiedRooms = rooms.filter((r) => r.status === "occupied").length;
  const occupancyRate = rooms.length > 0 ? ((occupiedRooms / rooms.length) * 100).toFixed(1) : 0;

  const today = new Date().toISOString().split("T")[0];
  const todayArrivals = reservations.filter((r) => {
    const checkInDate = new Date(r.checkInDate).toISOString().split("T")[0];
    return checkInDate === today && r.status === "confirmed";
  });

  const todayDepartures = reservations.filter((r) => {
    const checkOutDate = new Date(r.checkOutDate).toISOString().split("T")[0];
    return checkOutDate === today && r.status === "checked-in";
  });

  const recentReservations = reservations
    .filter((r) => r.status !== "completed" && r.status !== "cancelled")
    .sort((a, b) => new Date(a.checkInDate) - new Date(b.checkInDate))
    .slice(0, 5);

  const getGuestName = (guestId) => {
    const guest = guests.find((g) => g.Id === guestId);
    return guest?.name || "Unknown Guest";
  };

  const getRoomNumber = (roomId) => {
    const room = rooms.find((r) => r.Id === roomId);
    return room?.roomNumber || "N/A";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-md font-display font-bold text-gray-900 mb-2">
            Dashboard Overview
          </h1>
          <p className="text-gray-600">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => navigate("/reservations")}
        >
          <ApperIcon name="Plus" size={20} />
          New Reservation
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          icon="Percent"
          accentColor="primary"
          trend={{ direction: "up", value: "+2.5%" }}
        />
        <StatCard
          title="Available Rooms"
          value={availableRooms}
          icon="DoorOpen"
          accentColor="success"
        />
        <StatCard
          title="Today's Arrivals"
          value={todayArrivals.length}
          icon="LogIn"
          accentColor="accent"
        />
        <StatCard
          title="Today's Departures"
          value={todayDepartures.length}
          icon="LogOut"
          accentColor="warning"
        />
      </div>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Arrivals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-semibold text-gray-900">
              Today's Arrivals
            </h2>
            <div className="w-10 h-10 bg-gradient-to-br from-success/20 to-green-600/20 rounded-lg flex items-center justify-center">
              <ApperIcon name="LogIn" size={20} className="text-success" />
            </div>
          </div>
          {todayArrivals.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No arrivals scheduled for today
            </p>
          ) : (
            <div className="space-y-4">
              {todayArrivals.map((reservation) => (
                <div
                  key={reservation.Id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                      <ApperIcon name="User" size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {getGuestName(reservation.guestId)}
                      </p>
                      <p className="text-sm text-gray-500">
                        Room {getRoomNumber(reservation.roomId)} • {format(new Date(reservation.checkInDate), "h:mm a")}
                      </p>
                    </div>
                  </div>
                  <Badge variant="confirmed">Check-In</Badge>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Departures */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-semibold text-gray-900">
              Today's Departures
            </h2>
            <div className="w-10 h-10 bg-gradient-to-br from-warning/20 to-amber-600/20 rounded-lg flex items-center justify-center">
              <ApperIcon name="LogOut" size={20} className="text-warning" />
            </div>
          </div>
          {todayDepartures.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No departures scheduled for today
            </p>
          ) : (
            <div className="space-y-4">
              {todayDepartures.map((reservation) => (
                <div
                  key={reservation.Id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                      <ApperIcon name="User" size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {getGuestName(reservation.guestId)}
                      </p>
                      <p className="text-sm text-gray-500">
                        Room {getRoomNumber(reservation.roomId)} • {format(new Date(reservation.checkOutDate), "h:mm a")}
                      </p>
                    </div>
                  </div>
                  <Badge variant="checked-in">Check-Out</Badge>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Recent Reservations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-display font-semibold text-gray-900">
            Upcoming Reservations
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/reservations")}
          >
            View All
            <ApperIcon name="ArrowRight" size={18} />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">
                  Guest
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">
                  Room
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">
                  Check-In
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">
                  Check-Out
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-600 text-sm">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {recentReservations.map((reservation) => (
                <tr
                  key={reservation.Id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <p className="font-medium text-gray-900">
                      {getGuestName(reservation.guestId)}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-gray-900">
                      {getRoomNumber(reservation.roomId)}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-gray-900">
                      {format(new Date(reservation.checkInDate), "MMM dd, yyyy")}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-gray-900">
                      {format(new Date(reservation.checkOutDate), "MMM dd, yyyy")}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={reservation.status}>
                      {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;