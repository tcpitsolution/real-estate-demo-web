import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ListingsPage from "./pages/ListingsPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import InquiryPage from "./pages/InquiryPage";
import ContactPage from "./pages/ContactPage";

const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);
  const phone = "917508544679";
  const message = encodeURIComponent("Hello! I'm interested in a property. Can you help me?");

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed",
        bottom: "28px",
        right: "28px",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "linear-gradient(135deg, #25d366, #128c7e)",
        borderRadius: "999px",
        padding: hovered ? "12px 20px 12px 16px" : "14px",
        boxShadow: hovered
          ? "0 8px 32px rgba(37,211,102,0.5), 0 0 0 4px rgba(37,211,102,0.15)"
          : "0 4px 20px rgba(37,211,102,0.35)",
        transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        textDecoration: "none",
        overflow: "hidden",
        maxWidth: hovered ? "220px" : "52px",
      }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        style={{ width: "24px", height: "24px", flexShrink: 0, fill: "#fff" }}
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.736 5.469 2.027 7.77L0 32l8.437-2.01A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 0 1-6.771-1.854l-.486-.29-5.01 1.194 1.234-4.874-.317-.5A13.267 13.267 0 0 1 2.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.878c-.398-.199-2.354-1.162-2.72-1.294-.365-.133-.631-.199-.897.199-.265.398-1.03 1.294-1.263 1.56-.232.265-.465.298-.863.1-.398-.2-1.681-.62-3.202-1.977-1.183-1.056-1.982-2.36-2.214-2.758-.232-.398-.025-.613.175-.811.18-.178.398-.465.597-.698.2-.232.266-.398.398-.664.133-.265.067-.498-.033-.697-.1-.2-.897-2.162-1.23-2.96-.323-.778-.651-.672-.897-.684l-.764-.013c-.265 0-.697.1-1.063.498-.365.398-1.395 1.362-1.395 3.322s1.428 3.853 1.627 4.118c.2.265 2.81 4.29 6.808 6.017.951.41 1.694.655 2.272.839.954.304 1.823.261 2.51.158.765-.114 2.354-.962 2.687-1.891.332-.93.332-1.727.232-1.892-.1-.165-.365-.265-.763-.464z"/>
      </svg>

      {/* Label — visible on hover */}
      <span style={{
        color: "#fff",
        fontSize: "13px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        opacity: hovered ? 1 : 0,
        width: hovered ? "auto" : 0,
        transition: "opacity 0.25s ease",
        fontFamily: "Inter, sans-serif",
        letterSpacing: "0.02em",
      }}>
        Chat with us
      </span>
    </a>
  );
};

const App = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="flex flex-col" style={{ background: "#0d1117" }}>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<ListingsPage />} />
            <Route path="/properties/:id" element={<PropertyDetailPage />} />
          <Route path="/inquiry" element={<InquiryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />

        {/* ── Floating WhatsApp Button ── */}
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
};

export default App;
