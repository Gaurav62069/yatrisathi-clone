//Navbar.jsx
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-[20px]  transition-colors hover:text-[#fcc32c] ${
      isActive ? "text-[#fcc32c]" : "text-[#f4f4f6]"
    }`;
  const { pathname } = useLocation();
  return (
    <header className="absolute inset-x-0 top-0 z-40 w-full bg-transparent ">
      <nav className="flex w-full items-center justify-between pt-6 pb-5 md:py-9 page-px my-1 ">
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
        <ul className="hidden items-center gap-10 lg:flex">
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
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#2c2f3a] px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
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
