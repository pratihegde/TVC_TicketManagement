import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TicketDetailComponent from "../components/Tickets/TicketDetail";
import Button from "../components/UI/Button";

const TicketDetail = ({ tickets, onUpdateTicket, onDeleteTicket, onAddComment, currentUserId }) => {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const ticket = useMemo(() => tickets.find((item) => item.id === ticketId), [tickets, ticketId]);

  if (!ticket) {
    return (
      <div className="glass-panel rounded-2xl border border-white/70 p-5 shadow-soft">
        <p className="text-forest">Ticket not found.</p>
        <Link to="/list" className="mt-3 inline-flex">
          <Button variant="secondary">Back to list</Button>
        </Link>
      </div>
    );
  }

  return (
    <TicketDetailComponent
      ticket={ticket}
      onUpdate={onUpdateTicket}
      onDelete={(id) => {
        onDeleteTicket(id);
        navigate("/list");
      }}
      onAddComment={onAddComment}
      currentUserId={currentUserId}
    />
  );
};

export default TicketDetail;
