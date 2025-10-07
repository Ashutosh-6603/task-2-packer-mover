export default function SectionHeader({ number, firstHalf, secondHalf }) {
  return (
    <h2 className="relative inline-flex items-center justify-center text-7xl text-zinc-100 font-semibold">
      {number}
      <div className="absolute text-3xl font-bold text-center whitespace-nowrap">
        <span className="text-black">{firstHalf}</span>{" "}
        <span className="text-[#FFB118]">{secondHalf}</span>
      </div>
    </h2>
  );
}
