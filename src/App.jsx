import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import Modal from "./components/UI/Modal";
import TicketForm from "./components/Tickets/TicketForm";
import Button from "./components/UI/Button";
import Dashboard from "./pages/Dashboard";
import Board from "./pages/Board";
import ListView from "./pages/ListView";
import TicketDetail from "./pages/TicketDetail";
import { useTickets } from "./hooks/useTickets";
import { avatarOptions } from "./data/teamMembers";
import { useUserContext } from "./context/UserContext";

const UserOnboarding = () => {
  const { members, currentUserId, setCurrentUserId, updateMemberProfile, addMember } = useUserContext();
  const [draft, setDraft] = useState(currentUserId || members[0]?.id || "");
  const [newName, setNewName] = useState("");
  const [role, setRole] = useState("");
  const [avatar, setAvatar] = useState(avatarOptions[0]);

  const handleContinue = () => {
    if (!draft || !role.trim()) {
      return;
    }
    updateMemberProfile(draft, { role: role.trim(), avatar });
    setCurrentUserId(draft);
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="glass-panel w-full max-w-lg rounded-3xl border border-white/70 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.22em] text-forest/65">The Vegan Community</p>
        <h1 className="mt-2 text-4xl text-forest">Welcome to TVC Desk</h1>
        <p className="mt-3 text-sm text-forest/75">Select your name to continue into the internal workspace.</p>
        {members.length > 0 ? (
          <select
            className="mt-6 w-full rounded-xl border border-forest/15 bg-white px-3 py-2 text-sm text-forest"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        ) : null}
        <div className="mt-3 flex gap-2">
          <input
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="Name not listed? Add yourself"
            className="w-full rounded-xl border border-forest/15 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
          />
          <Button
            variant="secondary"
            onClick={() => {
              const createdId = addMember(newName);
              if (createdId) {
                setDraft(createdId);
                setNewName("");
              }
            }}
          >
            Add
          </Button>
        </div>
        <input
          value={role}
          onChange={(event) => setRole(event.target.value)}
          placeholder="Your role (e.g. Founder, Brand Manager)"
          className="mt-3 w-full rounded-xl border border-forest/15 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest"
        />
        <div className="mt-3 rounded-xl border border-forest/10 bg-white/80 p-3">
          <p className="text-xs uppercase tracking-wide text-forest/60">Choose avatar</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {avatarOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setAvatar(option)}
                className={`h-10 w-10 rounded-full text-xl ${
                  avatar === option ? "bg-forest text-cream" : "bg-cream text-forest"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <Button className="mt-4 w-full" onClick={handleContinue}>
          Continue
        </Button>
      </section>
    </main>
  );
};

const App = () => {
  const navigate = useNavigate();
  const { members, currentUserId } = useUserContext();
  const { tickets, createTicket, updateTicket, moveTicket, deleteTicket, addComment, stats, activity, myTickets } =
    useTickets();
  const [createOpen, setCreateOpen] = useState(false);
  const hasValidCurrentUser = members.some((member) => member.id === currentUserId);

  const sortedTickets = useMemo(
    () =>
      [...tickets].sort((a, b) => {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }),
    [tickets]
  );

  if (!currentUserId || !hasValidCurrentUser) {
    return <UserOnboarding />;
  }

  const handleCreateTicket = (formValues) => {
    const ticketId = createTicket(formValues, currentUserId);
    setCreateOpen(false);
    navigate(`/tickets/${ticketId}`);
  };

  return (
    <div className="mx-auto max-w-[1500px] gap-4 p-4 md:flex">
      <Sidebar />
      <main className="flex-1">
        <Header onCreateClick={() => setCreateOpen(true)} />
        <Routes>
          <Route
            path="/"
            element={<Dashboard tickets={sortedTickets} stats={stats} activity={activity} myTickets={myTickets} />}
          />
          <Route
            path="/board"
            element={<Board tickets={sortedTickets} onMoveTicket={moveTicket} onDeleteTicket={deleteTicket} />}
          />
          <Route path="/list" element={<ListView tickets={sortedTickets} />} />
          <Route
            path="/tickets/:ticketId"
            element={
              <TicketDetail
                tickets={sortedTickets}
                onUpdateTicket={updateTicket}
                onDeleteTicket={deleteTicket}
                onAddComment={addComment}
                currentUserId={currentUserId}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Modal title="Create Ticket" open={createOpen} onClose={() => setCreateOpen(false)}>
        <TicketForm onSubmit={handleCreateTicket} />
      </Modal>
    </div>
  );
};

export default App;
