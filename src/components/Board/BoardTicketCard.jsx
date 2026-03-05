import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Avatar from "../UI/Avatar";
import { useUserContext } from "../../context/UserContext";
import { BOARD_STATUSES, formatDate, isOverdue, priorityColorMap } from "../../utils/ticketHelpers";

const BoardTicketCard = ({ ticket, onDeleteTicket, onMoveTicket }) => {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const { memberMap, getMemberProfile } = useUserContext();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: ticket.id,
    data: { type: "ticket", ticketId: ticket.id, status: ticket.status }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const assignee = memberMap[ticket.assigneeId];
  const assigneeProfile = getMemberProfile(ticket.assigneeId);

  const nextStatus = useMemo(() => {
    const currentIndex = BOARD_STATUSES.indexOf(ticket.status);
    if (currentIndex < 0 || currentIndex === BOARD_STATUSES.length - 1) {
      return "";
    }
    return BOARD_STATUSES[currentIndex + 1];
  }, [ticket.status]);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative rounded-xl border border-forest/10 bg-white p-3 shadow-sm ${
        isDragging ? "z-30 opacity-70 shadow-soft" : ""
      }`}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setOpenMenu((prev) => !prev);
        }}
        className="absolute right-2 top-2 rounded-md px-2 py-1 text-sm font-bold text-forest/70 hover:bg-forest/10"
      >
        ...
      </button>

      {openMenu ? (
        <div className="absolute right-2 top-10 z-40 w-44 rounded-xl border border-forest/15 bg-white p-1 shadow-soft">
          <button
            className="w-full rounded-lg px-2 py-2 text-left text-xs font-semibold text-forest hover:bg-forest/10"
            onClick={() => navigate(`/tickets/${ticket.id}`)}
          >
            Open Ticket
          </button>
          <button
            className="w-full rounded-lg px-2 py-2 text-left text-xs font-semibold text-forest hover:bg-forest/10 disabled:opacity-50"
            disabled={!nextStatus}
            onClick={() => {
              if (!nextStatus) {
                return;
              }
              onMoveTicket(ticket.id, nextStatus);
              setOpenMenu(false);
            }}
          >
            {nextStatus ? `Move to ${nextStatus}` : "No Next Stage"}
          </button>
          <button
            className="w-full rounded-lg px-2 py-2 text-left text-xs font-semibold text-red-700 hover:bg-red-50"
            onClick={() => {
              if (window.confirm("Delete this ticket?")) {
                onDeleteTicket(ticket.id);
              }
              setOpenMenu(false);
            }}
          >
            Delete Ticket
          </button>
        </div>
      ) : null}

      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <div className="mb-2 flex items-start justify-between gap-2 pr-10">
          <button
            type="button"
            onClick={() => navigate(`/tickets/${ticket.id}`)}
            className="text-left text-sm font-semibold text-forest hover:underline"
          >
            {ticket.title}
          </button>
          <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${priorityColorMap[ticket.priority]}`}>
            {ticket.priority}
          </span>
        </div>
        <p className="text-xs text-forest/70">{ticket.id}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar name={assignee?.name || "NA"} avatar={assigneeProfile.avatar} size="sm" />
            <span className="text-xs font-medium text-forest">{assignee?.name || "Unknown"}</span>
          </div>
          <span className={`text-xs ${isOverdue(ticket) ? "font-semibold text-red-600" : "text-forest/70"}`}>
            {formatDate(ticket.dueDate)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BoardTicketCard;
