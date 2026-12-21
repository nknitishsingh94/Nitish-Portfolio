import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";

const ALL_CERTS = [
  {
    title: "Blockchain & Web3",
    org: "Tutedude",
    date: "Dec 2026",
    certId: "TD-NITI-WB-2144",
    category: "web3",
    img: "/certs/Web3.png",
    link: "/certs/Web3.png",
  },
  {
    title: "System Design",
    org: "Tutedude",
    date: "Dec 2026",
    certId: "TD-NITI-SD-1826",
    category: "web3",
    img: "/certs/system_design.png",
    link: "/certs/system_design.png",
  },
  {
    title: "Data Structure & Algorithm (Intermediate)",
    org: "TrainX",
    date: "Dec 2025",
    category: "core",
    img: "/certs/TrainX_DSA.png?v=2",
    link: "/certs/TrainX_DSA.png?v=2",
    rotate: true,
  },
  {
    title: "MERN Stack Training (45 Days)",
    org: "Techpile Technology",
    date: "Aug 2025",
    category: "core",
    img: "/certs/MERN.jpg",
    link: "/certs/MERN.jpg",
  },
  {
    title: "Web Development",
    org: "Internshala",
    date: "2024",
    category: "core",
    img: "/certs/Web Development.jpg",
    link: "/certs/Web Development.jpg",
  },
  {
    title: "Programming in Python with AI",
    org: "Internshala",
    date: "2024",
    category: "core",
    img: "/certs/WhatsApp Image 2025-11-11 at 00.23.48_72551b54.jpg",
    link: "/certs/WhatsApp Image 2025-11-11 at 00.23.48_72551b54.jpg",
  },
];

const TABS = [
  { id: "all", label: "ALL_BLOCKS" },
  { id: "web3", label: "WEB3 & SYSTEM DESIGN" },
  { id: "core", label: "FULL STACK & DSA" },
];

export default function Certificates() {
  const [tab, setTab] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleCerts =
    tab === "all" ? ALL_CERTS : ALL_CERTS.filter((cert) => cert.category === tab);

  return (
    <section className="container" style={{ padding: "40px 20px 60px" }}>
      <div className="web3-block" style={{ padding: "28px" }}>
        <div className="web3-block-header">
          <span className="web3-block-id">0x01 // VERIFIED CREDENTIALS</span>
          <span className="web3-badge web3-badge--emerald">
            <span className="web3-pulse-dot" />
            {ALL_CERTS.length} CERTIFICATES
          </span>
        </div>

        <h2 style={{ fontSize: "2rem", color: "#fff", margin: "0 0 6px" }}>
          Certificates <span style={{ color: "var(--accent)" }}>Vault</span> 🏅
        </h2>
        <p style={{ color: "var(--muted)", margin: 0 }}>
          Explore my verified Web3, System Design, DSA, and Full Stack certifications.
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                style={{
                  padding: "8px 18px",
                  borderRadius: 10,
                  border: active ? "1px solid var(--accent)" : "1px solid rgba(0, 229, 255, 0.16)",
                  cursor: "pointer",
                  background: active
                    ? "linear-gradient(90deg, rgba(0, 229, 255, 0.2), rgba(124, 58, 237, 0.24))"
                    : "rgba(10, 15, 29, 0.7)",
                  color: active ? "#fff" : "var(--muted)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  transition: "0.25s",
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          <AnimatePresence mode="wait">
            {visibleCerts.map((c, idx) => (
              <Motion.div
                key={c.title}
                className="cert web3-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                style={{
                  padding: 18,
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="web3-block-header" style={{ paddingBottom: 8, marginBottom: 12 }}>
                  <span className="web3-block-id">CERT #{String(idx + 1).padStart(2, "0")}</span>
                  <span className="mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>{c.date}</span>
                </div>

                <div
                  style={{
                    width: "100%",
                    height: 175,
                    borderRadius: 10,
                    overflow: "hidden",
                    marginBottom: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#060a14",
                    border: "1px solid rgba(0, 229, 255, 0.14)",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedCert(c)}
                >
                  <img
                    src={c.img}
                    alt={c.title}
                    style={{
                      width: c.rotate ? "auto" : "100%",
                      height: c.rotate ? "200%" : "100%",
                      objectFit: "cover",
                      transform: c.rotate ? "rotate(-90deg)" : "none",
                    }}
                  />
                </div>

                <strong style={{ fontSize: 16, fontFamily: "var(--font-display)" }}>{c.title}</strong>
                <div className="mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                  {c.org} • {c.date}
                </div>
                {c.certId && (
                  <div className="mono" style={{ fontSize: 11, color: "var(--accent)", marginTop: 4 }}>
                    ID: {c.certId}
                  </div>
                )}

                <div style={{ marginTop: 14, flex: 1, display: "flex", alignItems: "flex-end" }}>
                  <button
                    type="button"
                    className="web3-btn-primary"
                    onClick={() => setSelectedCert(c)}
                    style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                  >
                    Inspect Block
                  </button>
                </div>
              </Motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <Motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(3, 6, 14, 0.85)",
              backdropFilter: "blur(6px)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
            onClick={() => setSelectedCert(null)}
          >
            <Motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.85, rotate: selectedCert.rotate ? -90 : 0 }}
              animate={{ scale: 1, rotate: selectedCert.rotate ? -90 : 0 }}
              exit={{ scale: 0.85, rotate: selectedCert.rotate ? -90 : 0 }}
              style={{
                maxWidth: "90%",
                maxHeight: "85%",
                borderRadius: 12,
                border: "1px solid var(--accent)",
                boxShadow: "0 0 30px rgba(0, 229, 255, 0.25)",
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </Motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
