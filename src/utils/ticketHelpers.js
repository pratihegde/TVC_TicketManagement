export const STATUSES = ["Open", "In Progress", "Review", "Resolved", "Closed"];
export const BOARD_STATUSES = ["Open", "In Progress", "Review", "Resolved"];
export const PRIORITIES = ["Low", "Medium", "High", "Critical"];
export const CATEGORIES = ["Tech", "Operations", "Content", "Admin", "Bug", "Feature"];

export const priorityColorMap = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700"
};

export const statusColorMap = {
  Open: "bg-slate-100 text-slate-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Review: "bg-purple-100 text-purple-700",
  Resolved: "bg-emerald-100 text-emerald-700",
  Closed: "bg-zinc-200 text-zinc-700"
};

export const generateTicketId = (tickets) => {
  const sequence = tickets.reduce((max, ticket) => Math.max(max, ticket.sequence || 0), 0) + 1;
  return { id: `TVC-${String(sequence).padStart(3, "0")}`, sequence };
};

export const isOverdue = (ticket) => {
  if (!ticket.dueDate) {
    return false;
  }
  return new Date(ticket.dueDate) < new Date() && !["Resolved", "Closed"].includes(ticket.status);
};

export const formatDate = (isoDate) => {
  if (!isoDate) {
    return "-";
  }
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
};

