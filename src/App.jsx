import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Plans from "./pages/Plans";

import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export function TitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page =
      pathname === "/"
        ? "Home"
        : pathname.slice(1).charAt(0).toUpperCase() + pathname.slice(2);

    document.title = `Yatri Saathi | ${page}`;
  }, [pathname]);

  return null;
}
export default function App() {
  return (
    <>
      <TitleManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/plans" element={<Plans />} />
        </Route>
      </Routes>
    </>
  );
}
