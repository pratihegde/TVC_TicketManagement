import { formatDate } from "../../utils/ticketHelpers";
import { useUserContext } from "../../context/UserContext";

const ActivityFeed = ({ activity }) => {
  const { memberMap } = useUserContext();

  return (
    <section className="glass-panel rounded-2xl border border-white/70 p-4 shadow-soft">
      <h3 className="text-lg text-forest">Recent Activity</h3>
      <div className="mt-3 space-y-3">
        {activity.map((ticket) => (
          <article key={ticket.id} className="rounded-xl bg-white/80 p-3">
            <p className="text-sm font-semibold text-forest">{ticket.title}</p>
            <p className="mt-1 text-xs text-forest/70">
              Updated {formatDate(ticket.updatedAt)} by {memberMap[ticket.assigneeId]?.name || "Unknown"}.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ActivityFeed;
