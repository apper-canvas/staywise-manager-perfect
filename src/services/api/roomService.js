import roomsData from "@/services/mockData/rooms.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let rooms = [...roomsData];

const roomService = {
  getAll: async () => {
    await delay(300);
    return [...rooms];
  },

  getById: async (id) => {
    await delay(200);
    const room = rooms.find((r) => r.Id === parseInt(id));
    if (!room) throw new Error("Room not found");
    return { ...room };
  },

  create: async (roomData) => {
    await delay(400);
    const maxId = Math.max(...rooms.map((r) => r.Id), 0);
    const newRoom = {
      Id: maxId + 1,
      ...roomData,
      status: "available"
    };
    rooms.push(newRoom);
    return { ...newRoom };
  },

  update: async (id, roomData) => {
    await delay(350);
    const index = rooms.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Room not found");
    rooms[index] = { ...rooms[index], ...roomData };
    return { ...rooms[index] };
  },

  updateStatus: async (id, status) => {
    await delay(250);
    const index = rooms.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Room not found");
    rooms[index] = { ...rooms[index], status };
    return { ...rooms[index] };
  },

  delete: async (id) => {
    await delay(300);
    const index = rooms.findIndex((r) => r.Id === parseInt(id));
    if (index === -1) throw new Error("Room not found");
    rooms.splice(index, 1);
    return { success: true };
  },

  getAvailableRooms: async (checkInDate, checkOutDate) => {
    await delay(300);
    return rooms.filter((room) => room.status === "available");
  },

  getRoomsByStatus: async (status) => {
    await delay(250);
    return rooms.filter((room) => room.status === status);
  }
};

export default roomService;