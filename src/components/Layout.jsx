import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);

  // scroll to top on route change (the inner container scrolls, not the body)
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return (
    <div ref={scrollRef} className="snap-container bg-white overflow-x-hidden">
      <div className="relative">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
