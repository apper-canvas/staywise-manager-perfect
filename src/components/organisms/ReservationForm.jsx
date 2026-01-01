import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import FormField from "@/components/molecules/FormField";
import Button from "@/components/atoms/Button";
import ApperIcon from "@/components/ApperIcon";
import roomService from "@/services/api/roomService";
import guestService from "@/services/api/guestService";

const ReservationForm = ({ onSubmit, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    guestId: "",
    roomId: "",
    checkInDate: "",
    checkOutDate: "",
    numberOfGuests: "1",
    ...initialData
  });

  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [guestsData, roomsData] = await Promise.all([
        guestService.getAll(),
        roomService.getAll()
      ]);
      setGuests(guestsData);
      setRooms(roomsData.filter((r) => r.status === "available"));
    } catch (error) {
      toast.error("Failed to load form data");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateTotal = () => {
    if (!formData.roomId || !formData.checkInDate || !formData.checkOutDate) {
      return 0;
    }
    const room = rooms.find((r) => r.Id === parseInt(formData.roomId));
    if (!room) return 0;

    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    return nights * room.pricePerNight;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.guestId || !formData.roomId || !formData.checkInDate || !formData.checkOutDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    const total = calculateTotal();
    onSubmit({
      ...formData,
      guestId: parseInt(formData.guestId),
      roomId: parseInt(formData.roomId),
      numberOfGuests: parseInt(formData.numberOfGuests),
      totalAmount: total
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <ApperIcon name="Loader" size={32} className="animate-spin text-primary-600" />
      </div>
    );
  }

  const totalAmount = calculateTotal();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          label="Guest"
          name="guestId"
          type="select"
          value={formData.guestId}
          onChange={handleChange}
          required
          placeholder="Select a guest"
          options={guests.map((g) => ({
            value: g.Id,
            label: g.name
          }))}
        />

        <FormField
          label="Room"
          name="roomId"
          type="select"
          value={formData.roomId}
          onChange={handleChange}
          required
          placeholder="Select a room"
          options={rooms.map((r) => ({
            value: r.Id,
            label: `${r.roomNumber} - ${r.type} ($${r.pricePerNight}/night)`
          }))}
        />

        <FormField
          label="Check-In Date"
          name="checkInDate"
          type="datetime-local"
          value={formData.checkInDate}
          onChange={handleChange}
          required
        />

        <FormField
          label="Check-Out Date"
          name="checkOutDate"
          type="datetime-local"
          value={formData.checkOutDate}
          onChange={handleChange}
          required
        />

        <FormField
          label="Number of Guests"
          name="numberOfGuests"
          type="number"
          value={formData.numberOfGuests}
          onChange={handleChange}
          required
          min="1"
          max="10"
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Total Amount
          </label>
          <div className="px-4 py-2.5 bg-gradient-to-r from-accent-50 to-accent-100 border border-accent-200 rounded-lg">
            <p className="text-2xl font-display font-bold text-accent-700">
              ${totalAmount.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          <ApperIcon name="Check" size={18} />
          {initialData ? "Update Reservation" : "Create Reservation"}
        </Button>
      </div>
    </form>
  );
};

export default ReservationForm;