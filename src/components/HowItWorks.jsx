import { useState } from "react";
import { RIDER_STEPS, STORE_LINKS } from "../data/content";

export default function HowItWorks() {
  const [tab, setTab] = useState("Riders");

  return (
    <section
      id="how"
      className="bg-[#f1f1f1] flex flex-col justify-start page-px "
    >
      <div className="">
        <h1 className="text-[32px] lg:text-[50px] font-bold text-[#2c2f3a] mt-3">
          How it Works
        </h1>
        <span className="mt-[-0.25rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738]" />
      </div>

      {/* tabs */}
      <div className="mt-8 flex w-fit  rounded-full ">
        {["Riders", "Drivers"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full  transition-colors text-center mr-5  ${
              tab === t
                ? "bg-[#2c2f3a] text-white px-[2.5rem] py-[0.63rem]"
                : "text-[#2c2f3a] border border-[#2c2f3a] hover:text-brand-text px-[2.5rem] "
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* steps */}
      <div className="mt-[4.5rem] flex flex-col md:flex-row gap-10 md:gap-4 justify-between items-center md:items-start">
        {RIDER_STEPS.map((s) => (
          <div key={s.title} className="text-center w-[250px]">
            <img
              src={s.img}
              alt={s.title}
              className="mx-auto  h-[176px] w-[176px] rounded-[28px]"
            />
            <h3 className="mt-[4rem] text-[24px] font-medium text-[#2c2f3a]">
              {s.title}
            </h3>
            <p className=" text-[20px] leading-[1.4] text-[#64748b] ">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
