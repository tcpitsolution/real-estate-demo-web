import React, { useState } from "react";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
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
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const selectStyle = { background: "#1e2535", color: "#e8e6e1" };

  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: "#0d1117" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest mb-2">
            Get in touch
          </p>
          <h1 className="font-display text-4xl font-bold text-white">
            Contact Us
          </h1>
          <div className="gold-divider mt-3" />
          <p className="text-sm text-gray-400 mt-4 max-w-lg">
            Have a question or need help? Reach out and we'll get back to you
            within 24 hours.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* LEFT — Contact info + Map */}
          <div className="lg:col-span-2 flex flex-col gap-6 animate-slide-left">
            {/* Info cards */}
            <div
              className="rounded-2xl border border-white/8 p-6 flex flex-col gap-5"
              style={{ background: "#161b27" }}
            >
              {[
                {
                  icon: "📍",
                  label: "Office Address",
                  value: "Sector 44, Gurugram, Haryana 122003",
                },
                { icon: "📞", label: "Phone", value: "+7508544679" },
                { icon: "✉️", label: "Email", value: "solutiontcp@gmail.com" },
                {
                  icon: "🕐",
                  label: "Working Hours",
                  value: "Mon – Sat, 9:00 AM – 6:00 PM",
                },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-lg"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#c9a84c] font-semibold uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm text-gray-300">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div
              className="rounded-2xl overflow-hidden border border-white/8"
              style={{ height: "280px" }}
            >
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.0!2d77.0688!3d28.4595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18e3b8e3b8e3%3A0x1234567890abcdef!2sSector%2044%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT — Big Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl border border-white/8 p-8 flex flex-col gap-5 animate-slide-right"
            style={{ background: "#161b27" }}
          >
            <h2 className="font-display text-xl font-bold text-white mb-1">
              Send us a Message
            </h2>
            <div className="gold-divider mb-2" />

            {/* Name + Phone row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="input-premium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="input-premium"
                />
              </div>
            </div>

            {/* Email + Subject row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="input-premium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Subject *
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="input-premium"
                  style={selectStyle}
                >
                  <option value="" style={selectStyle}>
                    -- Select subject --
                  </option>
                  <option value="General Inquiry" style={selectStyle}>
                    General Inquiry
                  </option>
                  <option value="Property Visit" style={selectStyle}>
                    Schedule a Visit
                  </option>
                  <option value="Pricing" style={selectStyle}>
                    Pricing & Payment
                  </option>
                  <option value="Other" style={selectStyle}>
                    Other
                  </option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here... (e.g. property you're interested in, preferred visit time)"
                rows={6}
                required
                className="input-premium resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-gold w-full py-4 rounded-xl text-sm font-semibold tracking-wide"
            >
              Send Message →
            </button>

            {status === "success" && (
              <p className="text-sm text-emerald-400 text-center animate-fade-in">
                ✅ Message sent! We'll get back to you within 24 hours.
              </p>
            )}

            <p className="text-xs text-gray-600 text-center">
              🔒 Your information is completely secure and private
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
