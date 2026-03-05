const Badge = ({ children, tone = "default" }) => {
  const tones = {
    default: "bg-slate-100 text-slate-700",
    subtle: "bg-emerald-50 text-emerald-700",
    alert: "bg-red-100 text-red-700"
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};

export default Badge;

