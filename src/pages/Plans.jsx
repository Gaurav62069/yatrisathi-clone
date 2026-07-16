import { Check } from "lucide-react";
import FaqAccordion from "../components/FaqAccordion";

import { PLANS_HERO, STORE_LINKS } from "../data/content";
import Navbar from "../components/Navbar";

export default function Plans() {
  return (
    <>
      {/* Dark hero — matches the transparent navbar */}
      <section className="bg-[#2c2f3a]">
        <Navbar />
        <div className="flex w-full flex-col items-center gap-10 pb-16 pt-10 nav:pt-32 lg:flex-row lg:gap-16 lg:pb-24 page-px lg:pr-0 lg:pl-[12rem]">
          {/* left — copy */}
          <div className="flex-1">
            <h1 className="text-[36px] lg:text-[54px] font-semibold leading-light tracking-light text-white mt-5">
              {PLANS_HERO.title}
            </h1>
            <p className="mt-4 max-w-lg text-[20px]  text-white/70 ">
              {PLANS_HERO.body}
            </p>
            <ul className="mt-[5.5rem] space-y-3">
              {PLANS_HERO.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-green-400">
                    <Check size={16} />
                  </span>
                  <span className="font-semibold text-[18px]">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* right — illustration in a green circle */}
          <div className="flex flex-1 justify-end">
            <div className="flex  w-full items-end justify-end ">
              <img
                src={PLANS_HERO.img}
                alt="Yatri Sathi driver"
                className="w-full max-w-[470px] h-auto object-contain mr-[-0.1rem] mt-[2.5rem]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface-light">
        <div className="w-full mt-[5rem] page-px">
          <div className="text-left">
            <h1 className="text-[48px] font-semibold tracking-light text-[#454545] ">
              Frequently Asked Questions by Drivers
            </h1>
            <span className="mt-[0.55rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738]" />
          </div>

          <div className="mt-[3.2rem]">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
