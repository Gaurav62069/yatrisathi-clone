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
          <div className="flex flex-col lg:flex-row h-[100%] lg:h-fit w-full page-px max-[1338px]:pt-[2.5rem] justify-center items-center max-[1338px]:pb-[5rem]">
            {/* text — left */}
            <div className={`flex-1 w-full ${s.cls.h}`}>
              <Heading
                top={s.titleTop}
                bottom={s.titleBottom}
                dark={s.dark}
                className="min-[1339px]:mt-[0.45rem] text-[48px] min-[1339px]:text-[50px] mr-5"
              />
              <p
                className={`mt-[3.25rem] font-light text-[20px] min-[1339px]:text-[22.4px]  text-[#868b98] mr-7 ${s.cls.p}`}
              >
                {s.body}
              </p>
              <div className="">
                {" "}
                <DownloadBtn />
              </div>
            </div>
            {/* image — right */}
            <div className="flex-1 h-full ">
              <img
                src={s.img}
                alt={s.titleBottom}
                className={`${s.cls.img} min-[1339px]:ml-[4.35rem] ml-[2.35rem]`}
              />
            </div>
          </div>
        </section>
      ))}

      <section id="open" className="bg-[#2c2f3a] lg:h-screen">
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
