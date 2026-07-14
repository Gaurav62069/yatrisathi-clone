import { FEATURE_SECTIONS, OPEN_STATS, STORE_LINKS } from "../data/content";

export function DownloadBtn() {
  return (
    <a
      href={STORE_LINKS.play}
      target="_blank"
      rel="noreferrer"
      className=" inline-block rounded-lg bg-[#ffb738] px-[40px] py-[12px] text-[16px] text-[#101011] font-medium "
    >
      Download the App
    </a>
  );
}

function Heading({ top, bottom, dark, className }) {
  return (
    <div>
      <h2
        className={` font-bold leading-[1]   ${className} ${
          dark ? "text-white" : "text-[#454545]"
        }`}
      >
        {top}
        <br />
        {bottom}
      </h2>
      <span
        className={`mt-[0.55rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738] `}
      />
    </div>
  );
}

export default function FeatureSections() {
  return (
    <>
      {FEATURE_SECTIONS.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className={` ${s.dark ? "bg-[#2c2f3a]" : "bg-[#f1f1f1]"}`}
        >
          <div className=" flex h-screen w-full  page-px">
            {/* text — left */}
            <div className={`flex-1 ${s.cls.h}`}>
              <Heading
                top={s.titleTop}
                bottom={s.titleBottom}
                dark={s.dark}
                className="mt-[0.45rem]  text-[50px] mr-5"
              />
              <p
                className={`mt-[3.3rem] max-w-md font-light leading-9 tracking-wide text-[22px] mb-8 ${
                  s.dark ? "text-white/70" : "text-[#868b98]"
                }`}
              >
                {s.body}
              </p>
              <DownloadBtn />
            </div>
            {/* image — right */}
            <div className="flex-1 h-full pt-[11rem] pl-[10rem]">
              <img
                src={s.img}
                alt={s.titleBottom}
                className=" w-[50rem] h-[17rem] "
              />
            </div>
          </div>
        </section>
      ))}

      <section id="open" className="bg-[#2c2f3a] h-screen">
        <div className="flex w-full flex-col  page-px">
          <div className="flex-1">
            <Heading
              top="Open, Hi-Tech,"
              bottom="Sustainable"
              dark={true}
              className="text-[50px]"
            />
            <p className="my-[4rem]  text-[26px] font-light text-[#868b98]">
              100% Open-Source and open data. Built on open mobility platform.
            </p>
          </div>
          <div className="flex-1 space-y-5">
            <div className="flex-row nowrap  flex justify-evenly gap-8 mb-10">
              {OPEN_STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-white bg-[#ffffff14] h-fit w-fit px-[70px] py-[40px]  text-center"
                >
                  <p className="text-[20px] text-[#868b98]">{s.label}</p>
                  <p className="mt-1 text-[40px] font-bold text-white">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[20px]  text-[#53bb6f]">
                    {s.delta} ▲
                  </p>
                </div>
              ))}
            </div>
            <a
              href="https://github.com/nammayatri/nammayatri"
              target="_blank"
              rel="noreferrer"
              className=" inline-flex items-center gap-1.5 rounded-lg border border-[#b9babe] px-[2.55rem] py-3 text-[16px] font-medium text-[#b9babe] transition-colors hover:bg-white/5"
            >
              Visit GitHub <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
