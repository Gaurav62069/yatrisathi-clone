import AboutSections from "../components/AboutSections";
import Navbar from "../components/Navbar";
import { ABOUT_INTRO } from "../data/content";

export default function About() {
  return (
    <>
      {/* Intro band (navy) */}
      <section className="bg-[#2c2f3a]">
        <Navbar />
        <div className="w-full pt-28  page-px">
          <p className=" tracking-[0.3125em] mt-1 font-semibold text-[#868b98]">
            {ABOUT_INTRO.eyebrow}
          </p>
          <h1 className="mt-12 text-[32px] lg:text-[48px] font-bold tracking-light text-white">
            {ABOUT_INTRO.title}
          </h1>
          <div className="mt-8  space-y-5">
            {ABOUT_INTRO.paras.map((p, i) => (
              <p
                key={i}
                className="text-[18px] lg:text-[22.4px] font-light text-[#868b98] "
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <AboutSections />
    </>
  );
}
