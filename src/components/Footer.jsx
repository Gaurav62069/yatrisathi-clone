import { CONTACT, FOOTER_COLS, STORE_LINKS } from "../data/content";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#2c2f3a] text-white">
      {/* Top CTA */}
      <div className="page-px pt-[5rem]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}
          <div>
            <h2 className="text-[32px] lg:text-[50px] font-bold leading-[0.95]">
              Book and move,
              <br />
              anywhere in the city
            </h2>
          </div>

          {/* Right */}
          <div className="bg-white ">
            <img
              src="/img/YatriSathiQR.svg"
              alt="QR"
              className="h-auto w-48 lg:w-64"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 h-px w-full bg-white/10" />

        {/* Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1.6fr] gap-10 lg:gap-16">
          {FOOTER_COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[15px]  uppercase text-[#e5e7eb]">
                {col.heading}
              </h4>

              <ul className="mt-5 space-y-4">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[16px] text-[#868b98] ">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-[15px]  uppercase text-[#e5e7eb]">
              CONTACT US
            </h4>

            <p className="mt-5 text-[16px] leading-9 text-[#868b98]">
              For any complaints or concerns, please reach out to us at{" "}
              <a href={`mailto:${CONTACT.email}`} className="underline">
                {CONTACT.email}
              </a>{" "}
              or {CONTACT.riderPhone} (Rider Support),
              <br />
              {CONTACT.driverPhone} (Driver Support)
            </p>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-[15px]  text-[#868b98] ">
              Registered & Corporate Address
            </h4>

            <p className="mt-5 text-[16px] leading-9 text-[#868b98]">
              {CONTACT.address}
            </p>
          </div>
        </div>

        <div className="my-12 h-px w-full bg-white/10" />

        <p className="pb-8 text-center text-[#868b98]">
          © IT & E Dept., Govt. of West Bengal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
