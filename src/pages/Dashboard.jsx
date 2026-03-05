import { Link } from "react-router-dom";
import ActivityFeed from "../components/Dashboard/ActivityFeed";
import StatsCards from "../components/Dashboard/StatsCards";
import TicketCard from "../components/Tickets/TicketCard";
import { PRIORITIES } from "../utils/ticketHelpers";

const Dashboard = ({ tickets, stats, activity, myTickets }) => {
  const priorityCount = PRIORITIES.map((priority) => ({
    priority,
    count: tickets.filter((ticket) => ticket.priority === priority).length
  }));
  const maxCount = Math.max(...priorityCount.map((item) => item.count), 1);

  return (
    <div className="space-y-4">
      <StatsCards stats={stats} />
      <section className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <article className="glass-panel rounded-2xl border border-white/70 p-4 shadow-soft">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg text-forest">My Tickets</h3>
              <Link className="text-sm font-semibold text-forest hover:underline" to="/list">
                View all
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {myTickets.slice(0, 4).map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>
            {myTickets.length === 0 ? <p className="text-sm text-forest/65">No tickets assigned to you yet.</p> : null}
          </article>
          <ActivityFeed activity={activity} />
        </div>
        <article className="glass-panel rounded-2xl border border-white/70 p-4 shadow-soft">
          <h3 className="text-lg text-forest">Priority Heatmap</h3>
          <div className="mt-4 space-y-3">
            {priorityCount.map((item) => (
              <div key={item.priority}>
                <div className="mb-1 flex items-center justify-between text-sm text-forest">
                  <span>{item.priority}</span>
                  <span>{item.count}</span>
                </div>
                <div className="h-2 rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-forest"
                    style={{ width: `${Math.max((item.count / maxCount) * 100, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};

export default Dashboard;

