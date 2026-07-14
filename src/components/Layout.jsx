import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);

  // scroll to top on route change (the inner container scrolls, not the body)
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div ref={scrollRef} className="snap-container bg-white font-sans">
      <div className="relative">
        <Navbar />
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
