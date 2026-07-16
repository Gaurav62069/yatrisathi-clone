import { ABOUT_SECTIONS } from "../data/content";
import { DownloadBtn } from "./FeatureSections";
export default function AboutSections() {
  return (
    <>
      {ABOUT_SECTIONS.map((s) => (
        <section
          key={s.title}
          className={s.dark ? "bg-[#2c2f3a]" : "bg-[#f1f1f1]"}
        >
          <div className=" flex h-auto nav:h-screen w-full flex-col items-center gap-10 py-12 lg:flex-row lg:gap-16 lg:py-20 page-px">
            {/* text — left */}
            <div className="flex-1">
              <h1
                className={`text-[32px] lg:text-[50px] font-bold tracking-tight ${
                  s.dark ? "text-white" : "text-[#454545]"
                }`}
              >
                {s.title}
              </h1>
              {s.divider && (
                <span className="mt-[-0.25rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738]" />
              )}
              <div className="mt-6 max-w-xl space-y-4">
                {s.paras.map((p, i) => (
                  <p
                    key={i}
                    className={`text-[18px] lg:text-[22px] font-light leading-relaxed text-[#868b98]`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-2">
                <DownloadBtn />
              </div>
            </div>
            {/* image — right */}
            <div className="flex-1">
              <img
                src={s.img}
                alt={s.title}
                className="mx-auto w-full max-w-md"
              />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
