import guestsData from "@/services/mockData/guests.json";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let guests = [...guestsData];

const guestService = {
  getAll: async () => {
    await delay(300);
    return [...guests];
  },

  getById: async (id) => {
    await delay(200);
    const guest = guests.find((g) => g.Id === parseInt(id));
    if (!guest) throw new Error("Guest not found");
    return { ...guest };
  },

  create: async (guestData) => {
    await delay(400);
    const maxId = Math.max(...guests.map((g) => g.Id), 0);
    const newGuest = {
      Id: maxId + 1,
      ...guestData,
      currentRoomId: null
    };
    guests.push(newGuest);
    return { ...newGuest };
  },

  update: async (id, guestData) => {
    await delay(350);
    const index = guests.findIndex((g) => g.Id === parseInt(id));
    if (index === -1) throw new Error("Guest not found");
    guests[index] = { ...guests[index], ...guestData };
    return { ...guests[index] };
  },

  delete: async (id) => {
    await delay(300);
    const index = guests.findIndex((g) => g.Id === parseInt(id));
    if (index === -1) throw new Error("Guest not found");
    guests.splice(index, 1);
    return { success: true };
  },

  updateCurrentRoom: async (id, roomId) => {
    await delay(250);
    const index = guests.findIndex((g) => g.Id === parseInt(id));
    if (index === -1) throw new Error("Guest not found");
    guests[index] = { ...guests[index], currentRoomId: roomId };
    return { ...guests[index] };
  },

  search: async (query) => {
    await delay(250);
    const lowerQuery = query.toLowerCase();
    return guests.filter(
      (g) =>
        g.name.toLowerCase().includes(lowerQuery) ||
        g.email.toLowerCase().includes(lowerQuery) ||
        g.phone.includes(query)
    );
  }
};

export default guestService;