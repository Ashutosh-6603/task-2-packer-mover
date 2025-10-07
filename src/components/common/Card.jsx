export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md ${
        hover ? "hover:shadow-xl transition-shadow duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
