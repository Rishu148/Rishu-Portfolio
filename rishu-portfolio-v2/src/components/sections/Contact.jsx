import { useState } from "react";
import { INFO, CONTACT_LINKS } from "../../data/index.js";
import SectionHeader from "../ui/SectionHeader.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // 1. Sabse pehle input data store karne ke liye state banai
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // 2. Form submit karne ka function
  const handleSend = async () => {
    // Validation: Check karo fields khali toh nahi
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields!");
      return;
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "3a12b11d-5f85-46b4-8000-b9ddda9e1415",
        ...formData,
      }),
    });

    const result = await response.json();
    if (result.success) {
      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }
  };

  const HandleClick = (e,link) => {
      if (link.label === "Email"){
        return;
  }
e.preventDefault();
  window.open(link.href, '_blank', 'noopener,noreferrer');
};

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ padding: "120px 80px", borderColor: "var(--border)" }}
    >
      {/* Background decoration */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle,rgba(200,255,0,0.1),transparent 70%)",
          bottom: -100,
          right: -100,
          opacity: 0.08,
          animation: "blobDrift1 18s ease-in-out infinite alternate",
        }}
      />

      <SectionHeader
        tag="Get In Touch"
        ghost="LET'S"
        highlight="WORK TOGETHER."
      />

      <div
        className="contact-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}
      >
        {/* Left Side: Contact Links */}
        <div className="reveal-left">
          <p
            className="text-[15px] font-light leading-[1.85] mb-10 max-w-[400px]"
            style={{ color: "var(--muted)" }}
          >
            Have a project in mind? Send me a message and I'll get back to you
            within 24 hours.
          </p>

          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => HandleClick(e, link)}
              className="flex items-center gap-4 rounded-xl mb-3 no-underline cursor-none transition-all duration-200"
              style={{
                padding: "16px 20px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                display: "flex", 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(200,255,0,0.22)";
                e.currentTarget.style.background = "rgba(200,255,0,0.04)";
                e.currentTarget.style.transform = "translateX(6px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--surface)";
                e.currentTarget.style.transform = "";
              }}
            >
              {/* Icon Box */}
              <div
                className="w-11 h-11 rounded-[10px] flex items-center justify-center text-[18px] flex-shrink-0"
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--surface2)",
                }}
              >
                {link.icon}
              </div>

              {/* Text Info */}
              <div className="flex-grow">
                <div
                  className="text-[11px] tracking-[2px] uppercase mb-0.5"
                  style={{ color: "var(--muted)" }}
                >
                  {link.label}
                </div>
                <div
                  className="font-medium text-[14px]"
                  style={{ color: "var(--text)" }}
                >
                  {link.value}
                  
                </div>
              </div>

              <span
                className="ml-auto text-[18px]"
                style={{ color: "var(--accent)" }}
              >
                →
              </span>
            </a>
          ))}
        </div>

        {/* Right Side: Form */}
        <div className="reveal-right">
          <div
            className="rounded-[18px] p-9"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {/* NAME INPUT */}
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-[10px] text-[14px] outline-none mb-3"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                padding: "14px 18px",
                color: "var(--text)",
              }}
            />

            {/* EMAIL INPUT */}
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-[10px] text-[14px] outline-none mb-3"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                padding: "14px 18px",
                color: "var(--text)",
              }}
            />

            {/* SUBJECT INPUT */}
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full rounded-[10px] text-[14px] outline-none mb-3"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                padding: "14px 18px",
                color: "var(--text)",
              }}
            />

            {/* MESSAGE TEXTAREA */}
            <textarea
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full rounded-[10px] text-[14px] outline-none mb-3"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                padding: "14px 18px",
                color: "var(--text)",
                minHeight: 120,
              }}
            />

            <button
              onClick={handleSend}
              className="w-full font-display text-[18px] tracking-[2px] text-black rounded-lg border-none"
              style={{
                background: sent ? "#28c840" : "var(--accent)",
                padding: "16px 36px",
                cursor: "pointer",
              }}
            >
              {sent ? "MESSAGE SENT ✓" : "SEND MESSAGE"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
