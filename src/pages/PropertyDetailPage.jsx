import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { properties, getImage } from "../data";

const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((p) => p.id === id);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("success");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  if (!property) return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-fade-in">
      <p className="text-gray-400 text-lg">Property not found.</p>
      <button onClick={() => navigate("/properties")} className="mt-4 text-[#c9a84c] text-sm hover:underline">← Back to listings</button>
    </div>
  );

  const heroImg = getImage(property.id);

  return (
    <div className="max-w-4xl mx-auto px-4 pt-28 pb-10">
      {/* Back */}
      <button onClick={() => navigate("/properties")} className="text-sm text-gray-500 hover:text-[#c9a84c] transition-colors mb-5 flex items-center gap-1 animate-fade-up">
        ← Back to listings
      </button>

      {/* Hero */}
      <div className="img-zoom rounded-2xl overflow-hidden mb-7 animate-fade-in shadow-xl">
        <img src={heroImg} alt={property.title} className="w-full h-80 object-cover zoom-inner" />
      </div>

      {/* Title & meta */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="animate-fade-up">
          <h1 className="font-display text-3xl font-bold text-white mb-1">{property.title}</h1>
          <p className="text-sm text-gray-400">📍 {property.location}, {property.city}</p>
        </div>
        <div className="animate-fade-up delay-100 text-right">
          <p className="font-display text-3xl font-bold text-[#c9a84c]">
            ₹{property.price.toLocaleString("en-IN")}
          </p>
          {property.status === "For Rent" && <p className="text-xs text-gray-400">per month</p>}
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-7 animate-fade-up delay-200">
        {[property.status, ...(property.bhk > 0 ? [`${property.bhk} BHK`] : []), `${property.areaSqFt} sq ft`, property.furnishing, property.type].map((tag) => (
          <span key={tag} className="text-xs bg-white/5 text-gray-300 border border-white/8 px-3 py-1.5 rounded-full font-medium">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Left: Details */}
        <div className="md:col-span-3">
          {/* Description */}
          <div className="mb-7 animate-fade-up delay-300">
            <h2 className="font-display font-bold text-lg text-white mb-1">About this property</h2>
            <div className="gold-divider mb-3" />
            <p className="text-sm text-gray-400 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="animate-fade-up delay-400">
            <h2 className="font-display font-bold text-lg text-white mb-1">Amenities</h2>
            <div className="gold-divider mb-3" />
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <span key={a} className="text-xs bg-[#c9a84c]/10 text-[#a07830] border border-[#c9a84c]/20 px-3 py-1.5 rounded-full font-medium">
                  ✓ {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Inquiry form */}
        <div className="md:col-span-2 animate-slide-right">
          <div className="rounded-2xl border border-white/8 shadow-2xl p-6 md:sticky top-24 detail-form-sticky" style={{ background: "#161b27" }}>
            <h2 className="font-display font-bold text-lg text-white mb-1">Schedule a Visit</h2>
            <div className="gold-divider mb-4" />
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} className="input-premium" required />
              <input type="tel" name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} className="input-premium" required />
              <input type="email" name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} className="input-premium" />
              <textarea name="message" placeholder="Preferred visit time or message..." value={form.message} onChange={handleChange} className="input-premium resize-none" rows={3} />
              <button type="submit" className="btn-gold w-full py-3 rounded-xl text-sm font-semibold mt-1">
                Submit Inquiry
              </button>
            </form>
            {status === "success" && (
              <p className="mt-3 text-sm text-emerald-600 text-center animate-fade-in">✅ Inquiry submitted! We'll contact you soon.</p>
            )}
            <p className="text-xs text-gray-500 text-center mt-3">🔒 Your information is 100% secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
