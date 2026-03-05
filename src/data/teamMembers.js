export const defaultTeamMembers = [
  { id: "peter", name: "Peter" },
  { id: "rohit", name: "Rohit" },
  { id: "neha", name: "Neha" },
  { id: "bharath", name: "Bharath" },
  { id: "ashwini", name: "Ashwini" },
  { id: "mukta", name: "Mukta" },
  { id: "wendy", name: "Wendy" }
];

export const createMemberMap = (members) =>
  members.reduce((map, member) => {
    map[member.id] = member;
    return map;
  }, {});

export const avatarOptions = ["🥬", "🥕", "🍅", "🥑", "🍆", "🥦", "🍉", "🍓", "🍋", "🍇"];
