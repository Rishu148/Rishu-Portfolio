import { useState } from "react";
import { INFO, CONTACT_LINKS } from "../../data/index.js";
import SectionHeader from "../ui/SectionHeader.jsx";

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Input data state management setup nodes
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Dynamic handle request submissions
  const handleSend = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields!");
      return;
    }

    setIsSending(true);

    try {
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
        setTimeout(() => setSent(false), 4000);
      }
    } catch (error) {
      console.error("Form submission token break:", error);
    } finally {
      setIsSending(false);
    }
  };

  const HandleClick = (e, link) => {
    if (link.label === "Email") {
      return;
    }
    e.preventDefault();
    window.open(link.href, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-16 sm:px-12 md:px-16 lg:px-20 lg:py-28 bg-[#0a0a0a]"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Dynamic drifting backdrop background blob config */}
      <div
        className="absolute rounded-full blur-[100px] pointer-events-none opacity-10"
        style={{
          width: "min(100vw, 550px)",
          height: "min(100vw, 550px)",
          background: "radial-gradient(circle, var(--accent) 0%, transparent 75%)",
          bottom: -150,
          right: -150,
          animation: "blobDrift1 22s ease-in-out infinite alternate",
        }}
      />

      <SectionHeader
        tag="Get In Touch"
        ghost="LET'S"
        highlight="WORK TOGETHER."
      />

      {/* Grid Architecture framework */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 max-w-[1400px] mx-auto mt-10 lg:mt-16">
        
        {/* LEFT COMPONENT: Soft Interactive Contact Links */}
        <div className="reveal-left flex flex-col justify-center">
          <p 
            className="text-[14px] sm:text-[15px] font-normal leading-[1.85] mb-8 lg:mb-10 max-w-[440px]"
            style={{ color: "var(--muted)" }}
          >
            Have a project in mind? Send me a message and I'll get back to you
            within 24 hours.
          </p>

          <div className="flex flex-col gap-3.5 w-full max-w-[500px]">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => HandleClick(e, link)}
                className="flex items-center gap-4 rounded-xl no-underline cursor-default md:cursor-none transition-all duration-300 w-full group border bg-[var(--surface)] hover:bg-white/[0.01]"
                style={{
                  padding: "16px 20px",
                  borderColor: "var(--border)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)"
                  if (window.innerWidth > 768) {
                    e.currentTarget.style.transform = "translateX(6px)"
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)"
                  e.currentTarget.style.transform = ""
                }}
              >
                {/* Icon Circle Wrapper */}
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-[16px] sm:text-[18px] flex-shrink-0 transition-colors duration-300 bg-[var(--surface2)] group-hover:bg-black border"
                  style={{ borderColor: "var(--border)" }}
                >
                  {link.icon}
                </div>

                {/* Information Content Nodes */}
                <div className="flex-grow min-w-0">
                  <div className="text-[9px] sm:text-[10px] tracking-[2px] uppercase mb-0.5" style={{ color: "var(--muted)" }}>
                    {link.label}
                  </div>
                  <div className="font-medium text-[13px] sm:text-[14px] truncate" style={{ color: "var(--text)" }}>
                    {link.value}
                  </div>
                </div>

                {/* Right Arrow node shift layout matrix */}
                <span className="ml-auto text-[16px] sm:text-[18px] flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" style={{ color: "var(--accent)" }}>
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT COMPONENT: Input Sandbox Form Frame Wrapper */}
        <div className="reveal-right">
          <div
            className="rounded-[20px] p-6 sm:p-8 lg:p-10 max-w-[600px] lg:max-w-none mx-auto lg:mx-0 shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-[var(--surface)] border"
            style={{ borderColor: "var(--border)" }}
          >
            {/* NAME FIELD NODE */}
            <div className="relative mb-4 w-full">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl text-[14px] outline-none transition-all duration-300 border bg-[var(--bg)] text-[var(--text)] focus:border-[var(--accent)]"
                style={{ padding: "16px 20px", borderColor: "var(--border)" }}
              />
            </div>

            {/* EMAIL FIELD NODE */}
            <div className="relative mb-4 w-full">
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-xl text-[14px] outline-none transition-all duration-300 border bg-[var(--bg)] text-[var(--text)] focus:border-[var(--accent)]"
                style={{ padding: "16px 20px", borderColor: "var(--border)" }}
              />
            </div>

            {/* SUBJECT FIELD NODE */}
            <div className="relative mb-4 w-full">
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full rounded-xl text-[14px] outline-none transition-all duration-300 border bg-[var(--bg)] text-[var(--text)] focus:border-[var(--accent)]"
                style={{ padding: "16px 20px", borderColor: "var(--border)" }}
              />
            </div>

            {/* MESSAGE TEXTAREA NODE */}
            <div className="relative mb-5 w-full">
              <textarea
                placeholder="Your Message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-xl text-[14px] outline-none transition-all duration-300 border bg-[var(--bg)] text-[var(--text)] focus:border-[var(--accent)] resize-none"
                style={{ padding: "16px 20px", borderColor: "var(--border)", minHeight: 140 }}
              />
            </div>

            {/* NEXT LEVEL TRANSACTION SEND BUTTON MODULE */}
            <button
              onClick={handleSend}
              disabled={isSending || sent}
              className="w-full font-display text-[15px] sm:text-[16px] tracking-[2px] font-extrabold text-black rounded-xl border-none relative overflow-hidden transition-all duration-300 active:scale-[0.97] disabled:pointer-events-none flex items-center justify-center gap-2"
              style={{
                background: sent ? "#28c840" : "var(--accent)",
                padding: "16px 32px",
                boxShadow: sent ? "0 0 20px rgba(40,200,64,0.2)" : "none",
                cursor: "pointer"
              }}
            >
              {isSending ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING...</span>
                </div>
              ) : sent ? (
                <span className="animate-[fadeUp_0.3s_ease_both]">MESSAGE SENT ✓</span>
              ) : (
                <span>SEND MESSAGE</span>
              )}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
} 