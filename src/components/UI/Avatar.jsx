const Avatar = ({ name, avatar, size = "md" }) => {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizes = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-11 w-11 text-base"
  };

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-forest text-cream ${sizes[size]} font-bold`}
    >
      {avatar || initials}
    </div>
  );
};

export default Avatar;
