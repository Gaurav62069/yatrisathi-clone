import { TICKER_STATS } from "../data/content";

export default function StatsTicker() {
  // Duplicate only once
  const items = [...TICKER_STATS, ...TICKER_STATS];

  return (
    <div className=" bg-[#111111] py-[1.02rem]">
      <div className="w-full max-w-[38rem] mx-auto overflow-hidden">
        <div className="flex w-max whitespace-nowrap animate-[marquee_13s_linear_infinite] will-change-transform">
          {items.map((s, i) => (
            <span key={i} className="mx-2 text-white shrink-0">
              {s.label}: <span className="opacity-90">{s.value}</span>
              <span className="ml-3 text-gray-500">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
