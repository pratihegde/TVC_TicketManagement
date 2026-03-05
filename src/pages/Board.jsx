import { useMemo, useState } from "react";
import KanbanBoard from "../components/Board/KanbanBoard";
import { CATEGORIES } from "../utils/ticketHelpers";
import { useUserContext } from "../context/UserContext";

const Board = ({ tickets, onMoveTicket, onDeleteTicket }) => {
  const { members } = useUserContext();
  const [assigneeId, setAssigneeId] = useState("all");
  const [category, setCategory] = useState("all");

  const filteredTickets = useMemo(
    () =>
      tickets.filter((ticket) => {
        const assigneeMatch = assigneeId === "all" || ticket.assigneeId === assigneeId;
        const categoryMatch = category === "all" || ticket.category === category;
        return assigneeMatch && categoryMatch;
      }),
    [tickets, assigneeId, category]
  );

  return (
    <div className="space-y-4">
      <article className="glass-panel flex flex-wrap gap-3 rounded-2xl border border-white/70 p-4 shadow-soft">
        <select
          className="rounded-xl border border-forest/15 px-3 py-2 text-sm"
          value={assigneeId}
          onChange={(event) => setAssigneeId(event.target.value)}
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
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </article>
      <KanbanBoard tickets={filteredTickets} onMoveTicket={onMoveTicket} onDeleteTicket={onDeleteTicket} />
    </div>
  );
};

export default Board;
