import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/board", label: "Board" },
  { to: "/list", label: "List View" }
];

const Sidebar = () => {
  return (
    <aside className="glass-panel flex w-full flex-col rounded-2xl border border-white/70 p-5 shadow-soft md:h-[calc(100vh-2rem)] md:w-64 md:sticky md:top-4">
      <div className="mb-8">
        <img src="/tvclogo.svg" alt="The Vegan Community logo" className="h-16 w-auto" />
        <h1 className="mt-2 text-3xl text-forest">TVC Desk</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                isActive ? "bg-forest text-cream" : "text-forest hover:bg-forest/10"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
