import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PLANS_FAQ } from "../data/content";

export default function FaqAccordion() {
  // first item open by default
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-4">
      {PLANS_FAQ.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={i}
            className="overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#e5e7eb] px-6 lg:px-[3rem] py-[1.15rem]"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4  text-left"
            >
              <span className=" font-semibold text-[#454545] ">{item.q}</span>
              <ChevronDown
                size={22}
                className={`shrink-0 text-[#fcc32c] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && item.a && (
              <div className="px-6 pb-6 text-[14px] leading-relaxed text-[#6d7280] ">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
