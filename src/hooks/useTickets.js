import { useMemo } from "react";
import { useTicketContext } from "../context/TicketContext";
import { useUserContext } from "../context/UserContext";

export const useTickets = () => {
  const ticketContext = useTicketContext();
  const { currentUserId } = useUserContext();

  const myTickets = useMemo(
    () => ticketContext.tickets.filter((ticket) => ticket.assigneeId === currentUserId),
    [ticketContext.tickets, currentUserId]
  );

  return {
    ...ticketContext,
    currentUserId,
    myTickets
  };
};

