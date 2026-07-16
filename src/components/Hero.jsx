import { STORE_LINKS } from "../data/content";
import { DownloadBtn } from "./FeatureSections";
import Navbar from "./Navbar";
import StatsTicker from "./StatsTicker";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-auto min-h-[70vh] lg:h-screen bg-[url('/img/homeBg.png')] bg-no-repeat bg-[length:100%_100%] bg-center relative flex flex-col "
    >
      <Navbar />
      <div className="mt-9 min-[1339px]:mt-[7.25rem]">
        <StatsTicker />
      </div>
      <div className="flex h-full flex-row justify-around page-px mt-5">
        <div className="w-[31rem] max-[1338px]:flex-1 mt-[7.5rem] min-[1339px]:mt-[7.5rem] ">
          <h1 className="text-[48px] min-[1339px]:text-[60px] font-semibold text-white leading-[1.25] min-[1339px]:leading-[1] font-inter tracking-wide ">
            Book a cab with
            <br />
            <span className="text-[#fcc32c]">Zero Commission</span>
          </h1>
          <p className="tracking-wide min-[1339px]:leading-[1.35] leading-[1.55] text-[18px] min-[1339px]:text-[24px] text-[#e5e7eb] opacity-80 mt-5  font-inter font-light ">
            An open, fast and easy-to-use app by Govt. of WB for the people.
            Direct payment to drivers. 0% surge and 0% commission.
          </p>
          <div className="mt-[2.05rem] min-[1339px]:mt-[1.9rem]">
            <DownloadBtn />
          </div>
        </div>
        <div className=" max-[1338px]:flex-1 min-[1339px]:h-full ">
          <img
            src="/img/autoDriverWeb-YatriSathi.png"
            alt="Driver"
            className=" min-[1339px]:mx-[3.7rem] mx-[4.4rem] min-h-[440px] w-[95%] min-[1339px]:w-[303.27px] "
          />
        </div>
      </div>
    </section>
  );
}
