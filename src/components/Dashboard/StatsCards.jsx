const StatsCards = ({ stats }) => {
  const items = [
    { label: "Total", value: stats.total },
    { label: "Open", value: stats.open },
    { label: "In Progress", value: stats.inProgress },
    { label: "Resolved", value: stats.resolved },
    { label: "Overdue", value: stats.overdue }
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((item) => (
        <article
          key={item.label}
          className="glass-panel animate-fadeInUp rounded-2xl border border-white/70 p-4 shadow-soft"
        >
          <p className="text-xs uppercase tracking-wide text-forest/60">{item.label}</p>
          <p className="mt-2 text-2xl font-bold text-forest">{item.value}</p>
        </article>
      ))}
    </section>
  );
};

export default StatsCards;

