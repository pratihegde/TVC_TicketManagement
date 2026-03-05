import { useMemo, useState } from "react";
import TicketTable from "../components/ListView/TicketTable";
import { CATEGORIES, PRIORITIES, STATUSES } from "../utils/ticketHelpers";
import { useUserContext } from "../context/UserContext";

const compareValues = (a, b) => (a > b ? 1 : a < b ? -1 : 0);

const ListView = ({ tickets }) => {
  const { members } = useUserContext();
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    priority: "all",
    assigneeId: "all",
    category: "all"
  });
  const [sortBy, setSortBy] = useState("updatedAt");
  const [sortDirection, setSortDirection] = useState("desc");

  const filtered = useMemo(() => {
    const searched = tickets.filter((ticket) => {
      const searchMatch =
        ticket.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(filters.search.toLowerCase());
      const statusMatch = filters.status === "all" || ticket.status === filters.status;
      const priorityMatch = filters.priority === "all" || ticket.priority === filters.priority;
      const assigneeMatch = filters.assigneeId === "all" || ticket.assigneeId === filters.assigneeId;
      const categoryMatch = filters.category === "all" || ticket.category === filters.category;
      return searchMatch && statusMatch && priorityMatch && assigneeMatch && categoryMatch;
    });
    return searched.sort((first, second) => {
      const firstValue = first[sortBy] || "";
      const secondValue = second[sortBy] || "";
      const order = compareValues(firstValue, secondValue);
      return sortDirection === "asc" ? order : -order;
    });
  }, [tickets, filters, sortBy, sortDirection]);

  const handleSort = (nextSortBy) => {
    if (sortBy === nextSortBy) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortBy(nextSortBy);
    setSortDirection("asc");
  };

  return (
    <div className="space-y-4">
      <article className="glass-panel grid gap-3 rounded-2xl border border-white/70 p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-5">
        <input
          value={filters.search}
          onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
          placeholder="Search tickets..."
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
        />
        <select
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
          value={filters.status}
          onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
        >
          <option value="all">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <select
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
          value={filters.priority}
          onChange={(event) => setFilters((prev) => ({ ...prev, priority: event.target.value }))}
        >
          <option value="all">All Priorities</option>
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
        <select
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
          value={filters.assigneeId}
          onChange={(event) => setFilters((prev) => ({ ...prev, assigneeId: event.target.value }))}
        >
          <option value="all">All Assignees</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
        <select
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
          value={filters.category}
          onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </article>
      <TicketTable tickets={filtered} sortBy={sortBy} sortDirection={sortDirection} onSort={handleSort} />
    </div>
  );
};

export default ListView;
