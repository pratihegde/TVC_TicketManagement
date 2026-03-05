const Input = ({ label, error, className = "", ...props }) => {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      {label ? <span className="font-medium text-forest">{label}</span> : null}
      <input
        className={`w-full rounded-xl border border-forest/15 bg-white px-3 py-2 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15 ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
};

export default Input;

