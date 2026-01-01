import reservationsData from "@/services/mockData/reservations.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let reservations = [...reservationsData];

const reservationService = {
  getAll: async () => {
    await delay(300);
    return [...reservations];
  },

  getById: async (id) => {
    await delay(200);
    const reservation = reservations.find((r) => r.Id === parseInt(id));
    if (!reservation) throw new Error("Reservation not found");
    return { ...reservation };
  },

  create: async (reservationData) => {
    await delay(400);
    const maxId = Math.max(...reservations.map((r) => r.Id), 0);
    const newReservation = {
      Id: maxId + 1,
      ...reservationData,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };
    reservations.push(newReservation);
    return { ...newReservation };
  },

  update: async (id, reservationData) => {
    await delay(350);
    const index = reservations.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Reservation not found");
    reservations[index] = { ...reservations[index], ...reservationData };
    return { ...reservations[index] };
  },

  updateStatus: async (id, status) => {
    await delay(250);
    const index = reservations.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Reservation not found");
    reservations[index] = { ...reservations[index], status };
    return { ...reservations[index] };
  },

  delete: async (id) => {
    await delay(300);
    const index = reservations.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Reservation not found");
    reservations.splice(index, 1);
    return { success: true };
  },

  getByGuestId: async (guestId) => {
    await delay(250);
    return reservations.filter((r) => r.guestId === parseInt(guestId));
  },

  getByStatus: async (status) => {
    await delay(250);
    return reservations.filter((r) => r.status === status);
  },

  getTodayCheckIns: async () => {
    await delay(250);
    const today = new Date().toISOString().split("T")[0];
    return reservations.filter((r) => {
      const checkInDate = new Date(r.checkInDate).toISOString().split("T")[0];
      return checkInDate === today && r.status === "confirmed";
    });
  },

  getTodayCheckOuts: async () => {
    await delay(250);
    const today = new Date().toISOString().split("T")[0];
    return reservations.filter((r) => {
      const checkOutDate = new Date(r.checkOutDate).toISOString().split("T")[0];
      return checkOutDate === today && r.status === "checked-in";
    });
  }
};

export default reservationService;