import { Link } from "react-router-dom";
import { formatDate, priorityColorMap, statusColorMap } from "../../utils/ticketHelpers";
import { useUserContext } from "../../context/UserContext";

const TicketTable = ({ tickets, sortBy, sortDirection, onSort }) => {
  const { memberMap } = useUserContext();

  const headers = [
    { key: "id", label: "ID" },
    { key: "title", label: "Title" },
    { key: "priority", label: "Priority" },
    { key: "status", label: "Status" },
    { key: "assigneeId", label: "Assignee" },
    { key: "dueDate", label: "Due Date" }
  ];

  return (
    <div className="glass-panel overflow-x-auto rounded-2xl border border-white/70 p-3 shadow-soft">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-forest/10 text-forest">
            {headers.map((header) => (
              <th key={header.key} className="px-3 py-2">
                <button className="font-semibold" onClick={() => onSort(header.key)}>
                  {header.label}
                  {sortBy === header.key ? ` (${sortDirection})` : ""}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} className="border-b border-forest/10 last:border-none">
              <td className="px-3 py-2">
                <Link to={`/tickets/${ticket.id}`} className="font-semibold text-forest hover:underline">
                  {ticket.id}
                </Link>
              </td>
              <td className="px-3 py-2 text-forest">{ticket.title}</td>
              <td className="px-3 py-2">
                <span className={`rounded-full px-2 py-1 text-xs font-semibold ${priorityColorMap[ticket.priority]}`}>
                  {ticket.priority}
                </span>
              </td>
              <td className="px-3 py-2">
                <span className={`rounded-full px-2 py-1 text-xs font-semibold ${statusColorMap[ticket.status]}`}>
                  {ticket.status}
                </span>
              </td>
              <td className="px-3 py-2 text-forest">{memberMap[ticket.assigneeId]?.name}</td>
              <td className="px-3 py-2 text-forest/80">{formatDate(ticket.dueDate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TicketTable;
