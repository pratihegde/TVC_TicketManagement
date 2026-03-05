import { useState } from "react";
import { CATEGORIES, PRIORITIES, STATUSES, formatDate, priorityColorMap } from "../../utils/ticketHelpers";
import Avatar from "../UI/Avatar";
import Button from "../UI/Button";
import { useUserContext } from "../../context/UserContext";

const TicketDetail = ({ ticket, onUpdate, onDelete, onAddComment, currentUserId }) => {
  const { members, memberMap, getMemberProfile } = useUserContext();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    title: ticket.title,
    description: ticket.description,
    assigneeId: ticket.assigneeId,
    priority: ticket.priority,
    category: ticket.category,
    status: ticket.status,
    dueDate: ticket.dueDate ? new Date(ticket.dueDate).toISOString().slice(0, 10) : ""
  });
  const [comment, setComment] = useState("");

  const handleSave = () => {
    onUpdate(ticket.id, draft);
    setEditing(false);
  };

  return (
    <section className="space-y-4">
      <article className="glass-panel rounded-2xl border border-white/70 p-5 shadow-soft">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-forest/70">{ticket.id}</p>
            <h2 className="text-2xl text-forest">{ticket.title}</h2>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityColorMap[ticket.priority]}`}>
            {ticket.priority}
          </span>
        </div>

        {editing ? (
          <div className="space-y-3">
            <input
              value={draft.title}
              onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
              className="w-full rounded-xl border border-forest/15 px-3 py-2"
            />
            <textarea
              value={draft.description}
              onChange={(event) => setDraft((prev) => ({ ...prev, description: event.target.value }))}
              className="min-h-28 w-full rounded-xl border border-forest/15 px-3 py-2"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={draft.assigneeId}
                onChange={(event) => setDraft((prev) => ({ ...prev, assigneeId: event.target.value }))}
                className="rounded-xl border border-forest/15 px-3 py-2"
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
              <select
                value={draft.priority}
                onChange={(event) => setDraft((prev) => ({ ...prev, priority: event.target.value }))}
                className="rounded-xl border border-forest/15 px-3 py-2"
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
              <select
                value={draft.category}
                onChange={(event) => setDraft((prev) => ({ ...prev, category: event.target.value }))}
                className="rounded-xl border border-forest/15 px-3 py-2"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <select
                value={draft.status}
                onChange={(event) => setDraft((prev) => ({ ...prev, status: event.target.value }))}
                className="rounded-xl border border-forest/15 px-3 py-2"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="date"
              value={draft.dueDate}
              onChange={(event) => setDraft((prev) => ({ ...prev, dueDate: event.target.value }))}
              className="rounded-xl border border-forest/15 px-3 py-2"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-forest/80">{ticket.description}</p>
            <div className="grid gap-3 rounded-xl bg-white/80 p-4 text-sm sm:grid-cols-2">
              <p>
                <span className="font-semibold text-forest">Assignee:</span> {memberMap[ticket.assigneeId]?.name}
              </p>
              <p>
                <span className="font-semibold text-forest">Category:</span> {ticket.category}
              </p>
              <p>
                <span className="font-semibold text-forest">Status:</span> {ticket.status}
              </p>
              <p>
                <span className="font-semibold text-forest">Due:</span> {formatDate(ticket.dueDate)}
              </p>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setEditing(true)}>Edit Ticket</Button>
            </div>
            <div className="flex justify-end">
              <Button
                variant="ghost"
                className="border border-red-200 text-red-700 hover:bg-red-50"
                onClick={() => {
                  if (window.confirm("Delete this ticket permanently?")) {
                    onDelete(ticket.id);
                  }
                }}
              >
                Delete Ticket
              </Button>
            </div>
          </div>
        )}
      </article>

      <article className="glass-panel rounded-2xl border border-white/70 p-5 shadow-soft">
        <h3 className="text-lg text-forest">Comments</h3>
        <div className="mt-3 space-y-3">
          {ticket.comments.map((item) => (
            <div key={item.id} className="rounded-xl bg-white/85 p-3">
              <div className="mb-2 flex items-center gap-2">
                <Avatar
                  name={memberMap[item.authorId]?.name || "NA"}
                  avatar={getMemberProfile(item.authorId).avatar}
                  size="sm"
                />
                <p className="text-xs font-semibold text-forest">{memberMap[item.authorId]?.name}</p>
                <p className="ml-auto text-xs text-forest/60">{formatDate(item.createdAt)}</p>
              </div>
              <p className="text-sm text-forest/80">{item.message}</p>
            </div>
          ))}
          {ticket.comments.length === 0 ? (
            <p className="text-sm text-forest/65">No comments yet.</p>
          ) : null}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Write a comment..."
            className="w-full rounded-xl border border-forest/15 px-3 py-2 text-sm"
          />
          <Button
            onClick={() => {
              if (!comment.trim()) {
                return;
              }
              onAddComment(ticket.id, comment, currentUserId);
              setComment("");
            }}
          >
            Post
          </Button>
        </div>
      </article>
    </section>
  );
};

export default TicketDetail;
