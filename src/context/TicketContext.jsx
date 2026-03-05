import { createContext, useContext, useEffect, useMemo } from "react";
import { mockTickets } from "../data/mockTickets";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { generateTicketId, isOverdue } from "../utils/ticketHelpers";
import { useUserContext } from "./UserContext";

const TicketContext = createContext(null);

const sortByUpdated = (tickets) =>
  [...tickets].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

export const TicketProvider = ({ children }) => {
  const { members } = useUserContext();
  const [tickets, setTickets] = useLocalStorage("tvc-tickets", mockTickets);

  useEffect(() => {
    if (!members.length) {
      return;
    }
    const validMemberIds = new Set(members.map((member) => member.id));
    const fallbackAssigneeId = members[0].id;
    setTickets((prev) =>
      prev.map((ticket) =>
        validMemberIds.has(ticket.assigneeId) ? ticket : { ...ticket, assigneeId: fallbackAssigneeId }
      )
    );
  }, [members, setTickets]);

  const createTicket = (input, currentUserId) => {
    const now = new Date().toISOString();
    const { id, sequence } = generateTicketId(tickets);
    const newTicket = {
      id,
      sequence,
      title: input.title.trim(),
      description: input.description.trim(),
      assigneeId: input.assigneeId,
      reporterId: currentUserId,
      priority: input.priority,
      category: input.category,
      status: input.status,
      dueDate: input.dueDate ? new Date(input.dueDate).toISOString() : "",
      createdAt: now,
      updatedAt: now,
      comments: []
    };
    setTickets((prev) => sortByUpdated([newTicket, ...prev]));
    return newTicket.id;
  };

  const updateTicket = (ticketId, updates) => {
    const now = new Date().toISOString();
    setTickets((prev) =>
      sortByUpdated(
        prev.map((ticket) =>
          ticket.id === ticketId
            ? {
                ...ticket,
                ...updates,
                dueDate: updates.dueDate ? new Date(updates.dueDate).toISOString() : ticket.dueDate,
                updatedAt: now
              }
            : ticket
        )
      )
    );
  };

  const moveTicket = (ticketId, status) => {
    updateTicket(ticketId, { status });
  };

  const deleteTicket = (ticketId) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== ticketId));
  };

  const addComment = (ticketId, message, authorId) => {
    const now = new Date().toISOString();
    setTickets((prev) =>
      sortByUpdated(
        prev.map((ticket) => {
          if (ticket.id !== ticketId) {
            return ticket;
          }
          const comment = {
            id: `comment-${Math.random().toString(36).slice(2, 9)}`,
            authorId,
            message: message.trim(),
            createdAt: now
          };
          return {
            ...ticket,
            comments: [...ticket.comments, comment],
            updatedAt: now
          };
        })
      )
    );
  };

  const activity = useMemo(
    () =>
      tickets
        .slice()
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 12),
    [tickets]
  );

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((ticket) => ticket.status === "Open").length;
    const inProgress = tickets.filter((ticket) => ticket.status === "In Progress").length;
    const resolved = tickets.filter((ticket) => ticket.status === "Resolved").length;
    const overdue = tickets.filter(isOverdue).length;
    return { total, open, inProgress, resolved, overdue };
  }, [tickets]);

  return (
    <TicketContext.Provider
      value={{
        tickets,
        setTickets,
        createTicket,
        updateTicket,
        moveTicket,
        deleteTicket,
        addComment,
        activity,
        stats
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTicketContext = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTicketContext must be used inside TicketProvider");
  }
  return context;
};
