const Button = ({ children, type = "button", variant = "primary", className = "", ...props }) => {
  const variants = {
    primary: "bg-forest text-cream hover:bg-[#0f2a1d]",
    secondary: "bg-sage text-forest hover:bg-[#80ab80]",
    ghost: "bg-transparent text-forest hover:bg-forest/10"
  };

  return (
    <button
      type={type}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

