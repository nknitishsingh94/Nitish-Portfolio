import React, { useState } from "react";
import { motion as Motion } from "framer-motion";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";
import whatsappLogo from "../../public/whatsapp.png";
import instagramLogo from "../../public/insta.png";
import facebookLogo from "../../public/facebook.png";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.contact || !form.subject || !form.message) {
      setStatus("⚠️ Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const isEmail = emailPattern.test(form.contact);
    if (!isEmail && isNaN(form.contact)) {
      setStatus("⚠️ Please enter a valid email or phone number.");
      return;
    }

    setStatus("Sending...");

    fetch("https://formsubmit.co/ajax/nknitishsingh92@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: form.name,
        contact: form.contact,
        subject: form.subject,
        message: form.message,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success === "true" || data.success === true) {
          setStatus("✅ Message sent successfully!");
          setForm({ name: "", contact: "", subject: "", message: "" });
        } else {
          setStatus("✅ Message sent! (Check your email to activate if first time)");
          setForm({ name: "", contact: "", subject: "", message: "" });
        }
      })
      .catch((error) => {
        console.error(error);
        setStatus("❌ Failed to send. Please try again.");
      });
  };

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: "https://github.com/Nitish78004" },
    { img: linkedinLogo, title: "LinkedIn", link: "https://www.linkedin.com/in/nitishsingh27" },
    { img: gmailLogo, title: "Email", link: "mailto:nknitishsingh92@gmail.com" },
    { img: whatsappLogo, title: "WhatsApp", link: "https://wa.me/+918795919866" },
    { img: instagramLogo, title: "Instagram", link: "https://www.instagram.com/nitish_nk_8795/" },
    { img: facebookLogo, title: "Facebook", link: "https://www.facebook.com/nitish.singh.793931" },
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        color: "#fff",
        padding: "2.5rem 1.5rem 4rem",
        textAlign: "center",
      }}
    >
      <span className="web3-badge" style={{ marginBottom: "12px" }}>
        <span className="web3-pulse-dot" />
        0x01 // DIRECT TRANSMISSION
      </span>

      <Motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          fontSize: "clamp(2rem, 4vw, 2.7rem)",
          margin: "0.2rem 0 0.6rem",
          background: "linear-gradient(90deg, var(--accent), var(--accent-3))",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Let’s Connect &amp; Collaborate 🤝
      </Motion.h1>

      <Motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{
          fontSize: "1.05rem",
          color: "var(--muted)",
          maxWidth: "660px",
          marginBottom: "2rem",
          lineHeight: 1.6,
        }}
      >
        Whether it’s a Web3 DApp, a full-stack product, or a collaboration — send a message below.
      </Motion.p>

      {/* 🌟 Quick Links */}
      <Motion.div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "22px",
          marginBottom: "2.2rem",
        }}
      >
        {quickLinks.map((item, i) => (
          <Motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <Motion.img
              src={item.img}
              alt={item.title}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid var(--accent)",
                background: "rgba(10, 15, 29, 0.8)",
                padding: "8px",
              }}
            />
          </Motion.a>
        ))}
      </Motion.div>

      {/* 💌 Contact Form Block */}
      <Motion.form
        onSubmit={handleSubmit}
        className="web3-block"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          width: "100%",
          maxWidth: "540px",
          padding: "24px",
          textAlign: "left",
        }}
      >
        <div className="web3-block-header" style={{ marginBottom: "6px" }}>
          <span className="web3-block-id">MSG_BLOCK // ENCRYPTED FORM</span>
          <span className="web3-badge web3-badge--emerald">ONLINE</span>
        </div>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          aria-label="Your name"
          className="contact-input"
        />
        <input
          type="text"
          name="contact"
          placeholder="Your Email or Phone"
          value={form.contact}
          onChange={handleChange}
          required
          aria-label="Your contact info"
          className="contact-input"
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
          aria-label="Subject"
          className="contact-input"
        />
        <textarea
          name="message"
          placeholder="Your Message..."
          value={form.message}
          onChange={handleChange}
          required
          rows="5"
          aria-label="Your message"
          className="contact-input"
          style={{ resize: "none" }}
        />
        <Motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="web3-btn-primary"
          style={{ width: "100%", padding: "12px", marginTop: "4px" }}
        >
          🚀 Send Message
        </Motion.button>

        {status && (
          <Motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mono"
            style={{ marginTop: 8, color: "var(--accent)", fontWeight: 500, textAlign: "center", fontSize: "0.9rem" }}
          >
            {status}
          </Motion.p>
        )}
      </Motion.form>
    </section>
  );
}
