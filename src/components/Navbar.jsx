//Navbar.jsx
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `min-[1339px]:text-[20px]  transition-colors hover:text-[#fcc32c] ${
      isActive ? "text-[#fcc32c]" : "text-[#f4f4f6]"
    }`;
  const { pathname } = useLocation();
  return (
    <header className="relative min-[1339px]:absolute min-[1339px]:inset-x-0 min-[1339px]:top-0 z-40 w-full bg-transparent ">
      <nav className="flex w-full items-center justify-between pt-6 min-[1339px]:pb-5 page-px mt-[1rem]">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img
            src="/logos/YatriSathilogo.svg"
            alt="Yatri Sathi"
            className="h-10 w-auto"
          />
          {pathname === "/plans" && (
            <>
              <img
                src="/logos/Line.svg"
                alt="Yatri Sathi"
                className="h-full w-auto ml-4"
              />
              <img
                src="/logos/Plans.svg"
                alt="Yatri Sathi"
                className="h-full w-14 ml-4"
              />
            </>
          )}
        </NavLink>

        {/* Desktop links (right) */}
        <ul className="hidden min-[1339px]:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <li key={l.label} className="p-1">
              <NavLink to={l.to} end={l.to === "/"} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="hidden max-[1338px]:block text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <X size={26} />
          ) : (
            <svg
              height="19"
              width="24"
              fill="none"
              viewBox="0 0 24 19"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Menu</title>
              <path
                d="M1.5 17.5H22.5M1.5 9.5H22.5M1.5 1.5H22.5"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              ></path>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="bg-transparent page-px min-[1339px]:hidden">
          <ul className="mt-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={linkClass}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
