export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const baseStyles =
    "font-semibold rounded-md transition-all duration-300 inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-primary hover:bg-primary-dark text-white shadow-lg hover:shadow-xl",
    secondary:
      "bg-secondary hover:bg-secondary-light text-white shadow-lg hover:shadow-xl",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
