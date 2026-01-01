import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Chart from "react-apexcharts";
import StatCard from "@/components/molecules/StatCard";
import Button from "@/components/atoms/Button";
import ApperIcon from "@/components/ApperIcon";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import roomService from "@/services/api/roomService";
import reservationService from "@/services/api/reservationService";
import { format, subDays } from "date-fns";

const Reports = () => {
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadReportData();
  }, []);

  const loadReportData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [roomsData, reservationsData] = await Promise.all([
        roomService.getAll(),
        reservationService.getAll()
      ]);
      setRooms(roomsData);
      setReservations(reservationsData);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to load report data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadReportData} />;

  // Calculate statistics
  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === "occupied").length;
  const availableRooms = rooms.filter((r) => r.status === "available").length;
  const occupancyRate = totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : 0;

  const totalReservations = reservations.length;
  const completedReservations = reservations.filter((r) => r.status === "completed").length;
  const activeReservations = reservations.filter(
    (r) => r.status === "confirmed" || r.status === "checked-in"
  ).length;

  const totalRevenue = reservations
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + r.totalAmount, 0);

  // Prepare occupancy chart data (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return format(date, "MMM dd");
  });

  const occupancyData = last7Days.map(() => {
    return Math.floor(Math.random() * 30) + 50; // Mock data for visualization
  });

  const occupancyChartOptions = {
    chart: {
      type: "area",
      toolbar: { show: false },
      fontFamily: "Plus Jakarta Sans, sans-serif"
    },
    colors: ["#2C5F7C"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1
      }
    },
    xaxis: {
      categories: last7Days,
      labels: { style: { colors: "#6B7280", fontSize: "12px" } }
    },
    yaxis: {
      labels: {
        style: { colors: "#6B7280", fontSize: "12px" },
        formatter: (val) => `${val}%`
      }
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4
    },
    tooltip: {
      y: { formatter: (val) => `${val}%` }
    }
  };

  const occupancyChartSeries = [
    {
      name: "Occupancy Rate",
      data: occupancyData
    }
  ];

  // Prepare revenue chart data (by room type)
  const roomTypes = [...new Set(rooms.map((r) => r.type))];
  const revenueByType = roomTypes.map((type) => {
    const typeRooms = rooms.filter((r) => r.type === type);
    const typeReservations = reservations.filter((res) => {
      const room = rooms.find((r) => r.Id === res.roomId);
      return room?.type === type && res.status !== "cancelled";
    });
    return typeReservations.reduce((sum, r) => sum + r.totalAmount, 0);
  });

  const revenueChartOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "Plus Jakarta Sans, sans-serif"
    },
    colors: ["#D4AF37"],
    plotOptions: {
      bar: {
        borderRadius: 8,
        columnWidth: "60%",
        distributed: false
      }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: roomTypes,
      labels: { style: { colors: "#6B7280", fontSize: "12px" } }
    },
    yaxis: {
      labels: {
        style: { colors: "#6B7280", fontSize: "12px" },
        formatter: (val) => `$${val.toFixed(0)}`
      }
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4
    },
    tooltip: {
      y: { formatter: (val) => `$${val.toFixed(2)}` }
    }
  };

  const revenueChartSeries = [
    {
      name: "Revenue",
      data: revenueByType
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-md font-display font-bold text-gray-900 mb-2">
            Reports & Analytics
          </h1>
          <p className="text-gray-600">
            Track your hotel's performance and revenue metrics
          </p>
        </div>
        <Button variant="primary">
          <ApperIcon name="Download" size={20} />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon="DollarSign"
          accentColor="accent"
          trend={{ direction: "up", value: "+12.5%" }}
        />
        <StatCard
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          icon="Percent"
          accentColor="primary"
          trend={{ direction: "up", value: "+3.2%" }}
        />
        <StatCard
          title="Total Reservations"
          value={totalReservations}
          icon="Calendar"
          accentColor="success"
        />
        <StatCard
          title="Active Bookings"
          value={activeReservations}
          icon="CheckCircle"
          accentColor="warning"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-card p-6"
        >
          <h2 className="text-xl font-display font-semibold text-gray-900 mb-6">
            Occupancy Trend (Last 7 Days)
          </h2>
          <Chart
            options={occupancyChartOptions}
            series={occupancyChartSeries}
            type="area"
            height={300}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-card p-6"
        >
          <h2 className="text-xl font-display font-semibold text-gray-900 mb-6">
            Revenue by Room Type
          </h2>
          <Chart
            options={revenueChartOptions}
            series={revenueChartSeries}
            type="bar"
            height={300}
          />
        </motion.div>
      </div>

      {/* Room Status Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-card p-6"
      >
        <h2 className="text-xl font-display font-semibold text-gray-900 mb-6">
          Room Status Summary
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-success/20 to-green-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <ApperIcon name="CheckCircle" size={28} className="text-success" />
            </div>
            <p className="text-3xl font-display font-bold text-gray-900">
              {availableRooms}
            </p>
            <p className="text-sm text-gray-600 mt-1">Available</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-info/20 to-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <ApperIcon name="User" size={28} className="text-info" />
            </div>
            <p className="text-3xl font-display font-bold text-gray-900">
              {occupiedRooms}
            </p>
            <p className="text-sm text-gray-600 mt-1">Occupied</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-warning/20 to-amber-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <ApperIcon name="Loader" size={28} className="text-warning" />
            </div>
            <p className="text-3xl font-display font-bold text-gray-900">
              {rooms.filter((r) => r.status === "cleaning").length}
            </p>
            <p className="text-sm text-gray-600 mt-1">Cleaning</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-error/20 to-red-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <ApperIcon name="AlertTriangle" size={28} className="text-error" />
            </div>
            <p className="text-3xl font-display font-bold text-gray-900">
              {rooms.filter((r) => r.status === "maintenance").length}
            </p>
            <p className="text-sm text-gray-600 mt-1">Maintenance</p>
          </div>
        </div>
      </motion.div>

      {/* Reservation Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-card p-6"
      >
        <h2 className="text-xl font-display font-semibold text-gray-900 mb-6">
          Reservation Statistics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <ApperIcon name="Calendar" size={32} className="text-primary-600" />
              <p className="text-3xl font-display font-bold text-gray-900">
                {completedReservations}
              </p>
            </div>
            <p className="text-gray-700 font-medium">Completed Stays</p>
          </div>
          <div className="bg-gradient-to-br from-accent-50 to-amber-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <ApperIcon name="CheckCircle" size={32} className="text-accent-600" />
              <p className="text-3xl font-display font-bold text-gray-900">
                {activeReservations}
              </p>
            </div>
            <p className="text-gray-700 font-medium">Active Bookings</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <ApperIcon name="TrendingUp" size={32} className="text-success" />
              <p className="text-3xl font-display font-bold text-gray-900">
                {((completedReservations / totalReservations) * 100).toFixed(0)}%
              </p>
            </div>
            <p className="text-gray-700 font-medium">Completion Rate</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Reports;