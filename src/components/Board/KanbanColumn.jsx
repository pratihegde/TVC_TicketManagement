import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import BoardTicketCard from "./BoardTicketCard";

const KanbanColumn = ({ title, tickets, onDeleteTicket, onMoveTicket }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${title}`,
    data: { type: "column", status: title }
  });

  const ticketIds = tickets.map((ticket) => ticket.id);

  return (
    <div
      ref={setNodeRef}
      className={`glass-panel min-h-[320px] rounded-2xl border border-white/70 p-3 shadow-soft transition ${
        isOver ? "ring-2 ring-sage" : ""
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg text-forest">{title}</h3>
        <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold text-forest">{tickets.length}</span>
      </div>
      <SortableContext items={ticketIds} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <BoardTicketCard
              key={ticket.id}
              ticket={ticket}
              onDeleteTicket={onDeleteTicket}
              onMoveTicket={onMoveTicket}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default KanbanColumn;
