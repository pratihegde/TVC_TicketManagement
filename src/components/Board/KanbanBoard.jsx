import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { BOARD_STATUSES } from "../../utils/ticketHelpers";
import KanbanColumn from "./KanbanColumn";
import BoardTicketPreview from "./BoardTicketPreview";

const KanbanBoard = ({ tickets, onMoveTicket, onDeleteTicket }) => {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 130, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const activeTicket = useMemo(() => tickets.find((ticket) => ticket.id === activeId) || null, [tickets, activeId]);

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over) {
      return;
    }
    const activeTicketItem = tickets.find((ticket) => ticket.id === active.id);
    if (!activeTicketItem) {
      return;
    }

    let nextStatus = "";
    const overId = String(over.id);
    if (overId.startsWith("column-")) {
      nextStatus = overId.replace("column-", "");
    } else {
      const overTicket = tickets.find((ticket) => ticket.id === over.id);
      nextStatus = overTicket?.status || "";
    }

    if (!nextStatus || nextStatus === activeTicketItem.status) {
      return;
    }
    onMoveTicket(activeTicketItem.id, nextStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={({ active }) => setActiveId(String(active.id))}
      onDragCancel={() => setActiveId(null)}
      onDragEnd={handleDragEnd}
    >
      <section className="grid gap-4 xl:grid-cols-4">
        {BOARD_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            title={status}
            tickets={tickets.filter((ticket) => ticket.status === status)}
            onDeleteTicket={onDeleteTicket}
            onMoveTicket={onMoveTicket}
          />
        ))}
      </section>
      <DragOverlay>{activeTicket ? <BoardTicketPreview ticket={activeTicket} /> : null}</DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
