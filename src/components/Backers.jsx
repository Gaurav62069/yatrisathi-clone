export default function Backers() {
  return (
    <section id="plans" className="bg-white pt-[5.5rem] ">
      <div className="w-full flex flex-col justify-between page-px  ">
        <div className="mb-[8rem]">
          <p className="text-[16px] font-tight tracking-[0.4em] text-[#868b98]">
            TRUSTED AND
          </p>
          <h3 className=" text-[32px] lg:text-[50px] font-bold text-[#2c2f3a]">
            Backed by the Best
          </h3>
          <span className="mt-[-0.25rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738]" />
          <img
            src="/logos/juspayLogo.svg"
            alt="Juspay"
            className="mt-8 h-auto w-full max-w-md"
          />
        </div>

        <div className="">
          <h1 className="text-[50px] font-bold text-[#2c2f3a]">Member of</h1>

          <span className="mt-[-0.25rem] block h-[9.3px] w-32 opacity-50  bg-[#ffb738]" />
          <img
            src="/logos/ondcLogo.svg"
            alt="ONDC"
            className="mt-8 h-auto w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}
