import { Link } from "react-router-dom";
import { formatDate, isOverdue, priorityColorMap } from "../../utils/ticketHelpers";
import Avatar from "../UI/Avatar";
import { useUserContext } from "../../context/UserContext";

const TicketCard = ({ ticket }) => {
  const { memberMap, getMemberProfile } = useUserContext();
  const assignee = memberMap[ticket.assigneeId];
  const assigneeProfile = getMemberProfile(ticket.assigneeId);

  return (
    <Link
      to={`/tickets/${ticket.id}`}
      className="block animate-fadeInUp rounded-xl border border-forest/10 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-soft"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-forest">{ticket.title}</p>
        <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${priorityColorMap[ticket.priority]}`}>
          {ticket.priority}
        </span>
      </div>
      <p className="text-xs text-forest/70">{ticket.id}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar name={assignee?.name || "NA"} avatar={assigneeProfile.avatar} size="sm" />
          <span className="text-xs font-medium text-forest">{assignee?.name}</span>
        </div>
        <span className={`text-xs ${isOverdue(ticket) ? "font-semibold text-red-600" : "text-forest/70"}`}>
          {formatDate(ticket.dueDate)}
        </span>
      </div>
    </Link>
  );
};

export default TicketCard;
