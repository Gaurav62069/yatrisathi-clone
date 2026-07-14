import { STORE_LINKS } from "../data/content";
import StatsTicker from "./StatsTicker";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-[url('/img/homeBg.png')] bg-no-repeat bg-[length:100%_100%] bg-center relative flex flex-col overflow-hidden "
    >
      <div className="mt-[7.25rem]">
        <StatsTicker />
      </div>
      <div className="flex h-full flex-row items-center page-px nowrap mt-5">
        <div className=" flex-1  mt-[7.5rem]">
          <h1 className="text-[60px] font-bold text-white leading-[1]  font-inter font-semibold tracking-wide whitespace-nowrap">
            Book a cab with
            <br />
            <span className="text-[#fcc32c]">
              Zero <br />
              Commission
            </span>
          </h1>
          <p className="tracking-wide text-[24px] text-[#e5e7eb] wrap opacity-80 mt-4  font-inter font-light ">
            An open, fast and easy-to-use app by Govt. of WB for the people.
            Direct payment to drivers. 0% surge and 0% commission.
          </p>
        </div>
        <div className="flex-1 h-full ">
          <img
            src="/img/autoDriverWeb-YatriSathi.png"
            alt="Driver"
            className=" mx-[4.62rem] h-[440px] w-[303.27px] "
          />
        </div>
      </div>
    </section>
  );
}
