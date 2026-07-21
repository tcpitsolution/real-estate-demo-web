import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data";
import heroBg from "../assets/1st.jpg";
import apartmentImg from "../assets/2.jpg";
import houseImg from "../assets/3.jpg";
import plotImg from "../assets/4.jpg";

/* Animated counter hook */
const useCounter = (target, duration = 1800) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = target / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 16);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return [count, ref];
};

const StatItem = ({ value, suffix, label }) => {
  const [count, ref] = useCounter(value);
  return (
    <div ref={ref} className="stat-card animate-scale-in">
      <p className="text-3xl font-bold text-gold font-display">{count}{suffix}</p>
      <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
};

const testimonials = [
  { name: "Rajesh Sharma", role: "Home Buyer", text: "TCP Real State made our dream home a reality. The team was professional, transparent, and incredibly helpful throughout the entire process.", rating: 5 },
  { name: "Priya Malhotra", role: "Property Investor", text: "I've worked with many agents across India, but TCP stands out for their market knowledge and honest advice. Highly recommended!", rating: 5 },
  { name: "Amit Verma", role: "First-time Buyer", text: "As a first-time buyer, I was nervous. TCP guided me every step of the way. Found my perfect 3 BHK within my budget!", rating: 5 },
];

const HomePage = () => {
  const navigate = useNavigate();
  const featured = properties.slice(0, 4);
  const featuredRef = useRef(null);

  const scrollToFeatured = () => {
    featuredRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center bg-cover bg-center img-zoom" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="zoom-inner absolute inset-0 hero-gradient" />

        {/* Floating badge */}
        <div className="absolute top-28 right-6 md:right-16 glass rounded-2xl px-4 py-3 animate-float hidden md:block">
          <p className="text-white text-xs font-medium">🏆 India's #1 Trusted Agency</p>
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-4 py-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
            <span className="text-white/90 text-xs font-medium tracking-wide">Premium Properties Across India</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-5 leading-tight animate-fade-up delay-100 text-left">
            Find Your<br />
            <span className="text-gold">Dream Home</span><br />
            <span className="text-white/80 text-4xl md:text-5xl font-normal">with TCP Real State</span>
          </h1>

          <p className="text-white/70 text-base max-w-lg mb-8 leading-relaxed animate-fade-up delay-200 text-left">
            Discover handpicked luxury properties across India with transparent pricing, trusted agents, and seamless site visits.
          </p>

          <div className="flex flex-wrap gap-3 animate-fade-up delay-300 justify-start">
            <button className="btn-gold px-7 py-3.5 rounded-xl text-sm font-semibold" onClick={() => navigate("/properties")}>
              Explore Properties →
            </button>
            <button
              className="px-7 py-3.5 rounded-xl text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition-all backdrop-blur-sm"
              onClick={() => navigate("/contact")}
            >
              Book Free Consultation
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-14 grid grid-cols-3 gap-3 max-w-sm animate-fade-up delay-400">
            <StatItem value={120} suffix="+" label="Deals Closed" />
            <StatItem value={50} suffix="+" label="Active Listings" />
            <StatItem value={48} suffix="/5" label="Avg Rating" />
          </div>
        </div>

        {/* Scroll indicator — click to scroll down */}
        <button
          onClick={scrollToFeatured}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-fade-in delay-700 cursor-pointer group"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase group-hover:text-[#c9a84c] transition-colors">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
          <svg className="w-4 h-4 text-white/40 group-hover:text-[#c9a84c] transition-colors animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </section>

      {/* ── Featured Properties ── */}
      <section ref={featuredRef} className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2 animate-fade-up">Handpicked for you</p>
            <h2 className="font-display text-3xl font-bold text-white animate-fade-up delay-100">Featured Properties</h2>
            <div className="gold-divider mt-3 animate-fade-up delay-200" />
          </div>
          <button
            onClick={() => navigate("/properties")}
            className="hidden md:block text-sm text-[#c9a84c] font-medium hover:underline animate-fade-up"
          >
            View all →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p, i) => (
            <div key={p.id} className={`animate-fade-up delay-${(i + 1) * 100}`}>
              <PropertyCard property={p} onView={(id) => navigate(`/properties/${id}`)} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Why Choose ── */}
      <section className="border-y border-white/5" style={{ background: "#111827" }}>
        <div className="max-w-6xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
          <div className="animate-slide-left">
            <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2">Why TCP Real State</p>
            <h2 className="font-display text-3xl font-bold text-white mb-3">Your Trusted Partner<br />in Every Step</h2>
            <div className="gold-divider mb-5" />
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              We combine deep local market knowledge with a curated selection of properties so you can make confident, informed decisions.
            </p>
            <ul className="space-y-3">
              {[
                ["🏡", "Handpicked listings in family-friendly neighborhoods"],
                ["💎", "Transparent pricing with zero hidden charges"],
                ["🤝", "Trusted agents who speak your language"],
                ["⚡", "Quick responses for site visits and inquiries"],
              ].map(([icon, text], i) => (
                <li key={i} className={`flex items-start gap-3 animate-fade-up delay-${(i + 1) * 100}`}>
                  <span className="text-lg">{icon}</span>
                  <span className="text-sm text-gray-300">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0a0a0f] text-white p-8 flex flex-col justify-between animate-slide-right" style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}>
            <div>
              <div className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center mb-4">
                <span className="text-gold text-lg">★</span>
              </div>
              <h3 className="font-display text-xl font-bold mb-2">A Trusted Partner for Your Next Move</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                From first-time buyers to seasoned investors, TCP Real State helps you navigate India's property market with confidence and clarity.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[["120+", "Closed Deals"], ["50+", "Active Listings"], ["4.8★", "Avg Rating"]].map(([val, label], i) => (
                <div key={i} className={`stat-card animate-scale-in delay-${(i + 1) * 200}`}>
                  <p className="text-xl font-bold text-gold">{val}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Explore by Category ── */}
      <section style={{ background: "#0d1117" }}>
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2 animate-fade-up">Browse by type</p>
            <h2 className="font-display text-3xl font-bold text-white animate-fade-up delay-100">Explore by Category</h2>
            <div className="gold-divider mx-auto mt-3 animate-fade-up delay-200" />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { img: apartmentImg, label: "Apartments", desc: "Modern flats with convenient access to schools, offices and shopping.", type: "Apartment" },
              { img: houseImg, label: "Independent Houses", desc: "Spacious homes with private outdoor areas for your family.", type: "House" },
              { img: plotImg, label: "Residential Plots", desc: "Build your dream home on well-connected plots in growing areas.", type: "Plot" },
            ].map(({ img, label, desc, type }, i) => (
              <button
                key={type}
                onClick={() => navigate(`/properties?type=${type}`)}
                className={`group rounded-2xl overflow-hidden text-white text-left img-zoom animate-scale-in delay-${(i + 1) * 200} relative`}
                style={{ background: "#0a0a0f" }}
              >
                <div className="h-52 bg-cover bg-center zoom-inner" style={{ backgroundImage: `url(${img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold mb-0.5">{label}</h3>
                      <p className="text-xs text-gray-300 leading-relaxed">{desc}</p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold text-sm group-hover:bg-gold group-hover:text-white transition-all shrink-0 ml-3">→</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="border-t border-white/5" style={{ background: "#111827" }}>
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2 animate-fade-up">Client Stories</p>
            <h2 className="font-display text-3xl font-bold text-white animate-fade-up delay-100">What Our Clients Say</h2>
            <div className="gold-divider mx-auto mt-3 animate-fade-up delay-200" />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map(({ name, role, text, rating }, i) => (
              <div key={i} className={`testimonial-card animate-fade-up delay-${(i + 1) * 200}`}>
                <div className="flex gap-0.5 mb-3">
                  {Array(rating).fill(0).map((_, j) => <span key={j} className="text-gold text-sm">★</span>)}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">"{text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#a07830] flex items-center justify-center text-white text-sm font-bold">
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{name}</p>
                    <p className="text-xs text-gray-500">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo Notice ── */}
      <section className="border-t border-white/5" style={{ background: "#0d1117" }}>
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <span className="inline-block bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">Demo Website</span>
          <p className="text-gray-400 text-sm">
            This is a demo website created by <span className="text-white font-semibold">TCP IT Solution</span> to showcase a modern real estate platform.
          </p>
          <p className="text-gray-600 text-xs mt-1">All listings, agents, and data shown are for demonstration purposes only.</p>
        </div>
      </section>

      {/* ── Premium CTA Banner ── */}
      <section className="max-w-6xl mx-auto px-4 py-10 pb-16">
        <div
          className="rounded-3xl p-10 md:p-14 text-white text-center relative overflow-hidden animate-scale-in"
          style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 60%, #2a1a0a 100%)" }}
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 80% 50%, #c9a84c 0%, transparent 50%)" }} />
          <div className="relative">
            <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Limited Listings Available</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Ready to Find Your Perfect Property?</h2>
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
              Schedule a free consultation with our expert agents today. No pressure, just honest advice.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button className="btn-gold px-8 py-3.5 rounded-xl text-sm font-semibold" onClick={() => navigate("/contact")}>
                Book Free Consultation
              </button>
              <button
                className="px-8 py-3.5 rounded-xl text-sm font-semibold text-white border border-white/20 hover:bg-white/10 transition-all"
                onClick={() => navigate("/properties")}
              >
                Browse Properties
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
