import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";

const CERTS = {
  tech: [
    {
      title: "Data Structure & Algorithm (Intermediate)",
      org: "TrainX",
      date: "Dec 2025",
      img: "/certs/TrainX_DSA.png?v=2",
      link: "/certs/TrainX_DSA.png?v=2",
      rotate: true,
    },
    {
      title: "MERN Stack Training (45 Days)",
      org: "Techpile Technology",
      date: "Aug 2025",
      img: "/certs/MERN.jpg",
      link: "/certs/MERN.jpg",
    },
    {
      title: "Web Development",
      org: "Internshala",
      date: "2024",
      img: "/certs/Web Development.jpg",
      link: "/certs/Web Development.jpg",
    },
    {
      title: "Programming in Python with AI",
      org: "Internshala",
      date: "2024",
      img: "/certs/WhatsApp Image 2025-11-11 at 00.23.48_72551b54.jpg",
      link: "/certs/WhatsApp Image 2025-11-11 at 00.23.48_72551b54.jpg",
    },
  ],
  other: [
    {
      title: "BlockChain",
      org: "Youtube Tutorials",
      date: "2025",
      img: "/certs/cert3.svg",
      link: "/certs/cert3.svg",
    },
  ],
};

export default function Certificates() {
  const [tab, setTab] = useState("tech");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="container" style={{ padding: "40px 20px 60px" }}>
      <div className="web3-block" style={{ padding: "28px" }}>
        <div className="web3-block-header">
          <span className="web3-block-id">0x01 // VERIFIED CREDENTIALS</span>
          <span className="web3-badge">CERTIFICATES</span>
        </div>

        <h2 style={{ fontSize: "2rem", color: "#fff", margin: "0 0 6px" }}>
          Certificates <span style={{ color: "var(--accent)" }}>Vault</span> 🏅
        </h2>
        <p style={{ color: "var(--muted)", margin: 0 }}>
          Explore my technical and blockchain certifications.
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          {["tech", "other"].map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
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
                {t === "tech" ? "TECH_BLOCKS" : "WEB3 & OTHERS"}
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
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          <AnimatePresence mode="wait">
            {CERTS[tab].map((c, idx) => (
              <Motion.div
                key={c.title}
                className="cert web3-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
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
                    height: 165,
                    borderRadius: 10,
                    overflow: "hidden",
                    marginBottom: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#060a14",
                    border: "1px solid rgba(0, 229, 255, 0.14)",
                  }}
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
                <div className="mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, flex: 1 }}>
                  {c.org} • {c.date}
                </div>

                <div style={{ marginTop: 14 }}>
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
