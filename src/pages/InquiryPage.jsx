import React, { useState } from "react";
import { properties, getImage } from "../data";
import heroBg from "../assets/5.jpg";

const steps = [
  { num: "01", title: "Submit Inquiry", desc: "Fill in your details and select the property you're interested in." },
  { num: "02", title: "We Call You", desc: "Our expert agent contacts you within 2 hours to understand your needs." },
  { num: "03", title: "Site Visit", desc: "We schedule a convenient site visit at your preferred time." },
  { num: "04", title: "Close the Deal", desc: "Complete paperwork with full transparency — no hidden charges." },
];

const InquiryPage = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", propertyId: "", visitDate: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      if (!/^\d*$/.test(value) || value.length > 10) return;
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("success");
    setForm({ name: "", phone: "", email: "", propertyId: "", visitDate: "", message: "" });
  };

  const selectStyle = { background: "#1e2535", color: "#e8e6e1" };
  const selectedProperty = properties.find((p) => p.id === form.propertyId);

  return (
    <div style={{ background: "#0d1117" }}>

      {/* ── Hero Banner ── */}
      <section className="relative h-72 md:h-96 bg-cover bg-center img-zoom" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="zoom-inner absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(10,10,15,0.6) 50%, rgba(201,168,76,0.1) 100%)" }} />
        <div className="relative h-full flex flex-col justify-center max-w-6xl mx-auto px-4 pt-16">
          <div className="inline-flex items-center gap-2 mb-4 animate-fade-up" style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "999px", padding: "6px 16px", width: "fit-content" }}>
            <span className="w-2 h-2 rounded-full bg-[#c9a84c]" />
            <span className="text-[#e8c97a] text-xs font-semibold tracking-widest uppercase">Property Inquiry</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3 animate-fade-up delay-100">
            Find Your Perfect<br /><span className="text-[#c9a84c]">Property Today</span>
          </h1>
          <p className="text-gray-300 text-sm max-w-md animate-fade-up delay-200">
            Submit your inquiry and our expert agents will get back to you within 2 hours.
          </p>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="border-b border-white/5" style={{ background: "#111827" }}>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-8 animate-fade-up">
            <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2">Simple Process</p>
            <h2 className="font-display text-2xl font-bold text-white">How It Works</h2>
            <div className="gold-divider mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map(({ num, title, desc }, i) => (
              <div key={num} className={`relative p-5 rounded-2xl border border-white/6 animate-fade-up delay-${(i + 1) * 100}`}
                style={{ background: "#161b27" }}>
                {/* connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 w-4 h-px translate-x-full" style={{ background: "rgba(201,168,76,0.3)" }} />
                )}
                <p className="font-display text-3xl font-bold mb-3" style={{ color: "rgba(201,168,76,0.25)" }}>{num}</p>
                <p className="text-sm font-semibold text-white mb-1">{title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Form Section ── */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* LEFT — Why inquire + selected property preview */}
          <div className="lg:col-span-2 flex flex-col gap-6 animate-slide-left">

            {/* Why TCP */}
            <div className="rounded-2xl border border-white/8 p-6" style={{ background: "#161b27" }}>
              <h3 className="font-display text-lg font-bold text-white mb-4">Why Inquire with TCP?</h3>
              <ul className="flex flex-col gap-3">
                {[
                  ["⚡", "Response within 2 hours"],
                  ["🔒", "Zero brokerage hidden fees"],
                  ["🏡", "500+ verified properties"],
                  ["🤝", "Dedicated personal agent"],
                  ["📋", "End-to-end paperwork help"],
                ].map(([icon, text]) => (
                  <li key={text} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-base"
                      style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}>
                      {icon}
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Selected property preview */}
            {selectedProperty ? (
              <div className="rounded-2xl border border-[#c9a84c]/30 overflow-hidden animate-scale-in" style={{ background: "#161b27" }}>
                <div className="relative h-40 img-zoom">
                  <img src={getImage(selectedProperty.id)} alt={selectedProperty.title} className="w-full h-full object-cover zoom-inner" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }} />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-white bg-emerald-500 px-2 py-0.5 rounded-full">
                    {selectedProperty.status}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#c9a84c] font-semibold uppercase tracking-wider mb-1">Selected Property</p>
                  <p className="text-sm font-semibold text-white mb-1 line-clamp-1">{selectedProperty.title}</p>
                  <p className="text-xs text-gray-500 mb-2">📍 {selectedProperty.location}, {selectedProperty.city}</p>
                  <p className="text-lg font-bold text-[#c9a84c] font-display">
                    ₹{selectedProperty.price.toLocaleString("en-IN")}
                    {selectedProperty.status === "For Rent" && <span className="text-xs text-gray-400 font-normal ml-1">/mo</span>}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center" style={{ background: "#161b27" }}>
                <p className="text-3xl mb-2">🏠</p>
                <p className="text-sm text-gray-500">Select a property from the form to see its preview here</p>
              </div>
            )}
          </div>

          {/* RIGHT — Form */}
          <form onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl border border-white/8 p-8 flex flex-col gap-5 animate-slide-right"
            style={{ background: "#161b27" }}>

            <div>
              <h2 className="font-display text-xl font-bold text-white mb-1">Submit Your Inquiry</h2>
              <div className="gold-divider mb-1" />
              <p className="text-xs text-gray-500 mt-2">All fields marked * are required</p>
            </div>

            {/* Name + Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Full Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Your full name" required className="input-premium" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone *</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX" required className="input-premium" />
              </div>
            </div>

            {/* Email + Visit Date */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com" className="input-premium" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Preferred Visit Date</label>
                <input type="date" name="visitDate" value={form.visitDate} onChange={handleChange}
                  className="input-premium" style={{ colorScheme: "dark" }} />
              </div>
            </div>

            {/* Property Select */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Select Property *</label>
              <select name="propertyId" value={form.propertyId} onChange={handleChange} required
                className="input-premium" style={selectStyle}>
                <option value="" style={selectStyle}>-- Choose a property --</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id} style={selectStyle}>
                    {p.title} — {p.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange}
                placeholder="Tell us more — preferred visit time, budget, specific requirements..."
                rows={5} className="input-premium resize-none" />
            </div>

            <button type="submit" className="btn-gold w-full py-4 rounded-xl text-sm font-semibold tracking-wide">
              Submit Inquiry →
            </button>

            {status === "success" && (
              <div className="rounded-xl border border-emerald-500/20 p-4 text-center animate-fade-in" style={{ background: "rgba(16,185,129,0.08)" }}>
                <p className="text-emerald-400 font-semibold text-sm">✅ Inquiry Submitted Successfully!</p>
                <p className="text-xs text-gray-500 mt-1">Our agent will call you within 2 hours.</p>
              </div>
            )}

            <p className="text-xs text-gray-600 text-center">🔒 Your information is completely secure and private</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default InquiryPage;
