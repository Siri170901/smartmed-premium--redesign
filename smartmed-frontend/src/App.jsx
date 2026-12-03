import React from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import VerifyMedicine from "./pages/VerifyMedicine";
import RegisterBatch from "./pages/RegisterBatch";

function ScrollHandler() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#about") {
      requestAnimationFrame(() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollHandler />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify" element={<VerifyMedicine />} />
        <Route path="/register-batch" element={<RegisterBatch />} />
        <Route path="*" element={<main className="container page-section"><div className="not-found result-panel"><h1>Page not found</h1><p>The page you requested does not exist.</p><a className="button button-primary" href="/">Back to home</a></div></main>} />
      </Routes>
      <Footer />
    </div>
  );
}
