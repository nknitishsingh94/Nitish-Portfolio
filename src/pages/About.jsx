import React from "react";
import { motion as Motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";

const EDUCATION = [
  {
    code: "EDU #01",
    tag: "2022 – 2026",
    icon: <FaUniversity size={38} color="var(--accent)" />,
    title: "B.Tech in Computer Science Engineering",
    org: "R.R Group of Institutions — Lucknow, Uttar Pradesh",
    meta: "4th Year (Pursuing) | Current CGPA: 7.4",
  },
  {
    code: "EDU #02",
    tag: "COMPLETED 2022",
    icon: <FaGraduationCap size={36} color="var(--accent)" />,
    title: "Higher Secondary Education (12th Grade)",
    org: "Janta Inter College — Sohang Kushinagar, Uttar Pradesh",
    meta: "UP Board | Percentage: 74%",
  },
  {
    code: "EDU #03",
    tag: "COMPLETED 2020",
    icon: <FaSchool size={34} color="var(--accent)" />,
    title: "Secondary Education (10th Grade)",
    org: "Janta Inter College — Sohang Kushinagar, Uttar Pradesh",
    meta: "UP Board | Percentage: 78%",
  },
];

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        padding: "2.5rem 1rem 4rem",
      }}
    >
      {/* --- About Me + Education Section --- */}
      <Motion.div
        className="web3-block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "0.5rem",
          lineHeight: 1.8,
          padding: "2.4rem clamp(1.4rem, 4vw, 3rem)",
        }}
      >
        <div className="web3-block-header">
          <span className="web3-block-id">0x00 // GENESIS PROFILE</span>
          <span className="web3-badge web3-badge--emerald">
            <span className="web3-pulse-dot" />
            WEB3 &amp; MERN DEVELOPER
          </span>
        </div>

        {/* --- Header --- */}
        <h2
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.2rem)",
            margin: "0 0 1rem",
            background: "linear-gradient(90deg, var(--accent), var(--accent-3))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
        <p
          style={{
            fontSize: "1.06rem",
            color: "rgba(226, 232, 240, 0.9)",
            marginBottom: "1rem",
          }}
        >
          Hi, I’m <strong>Nitish Singh</strong> — a passionate{" "}
          <strong>Blockchain Developer</strong>, <strong>Frontend Developer</strong>,{" "}
          <strong>Backend Developer</strong>, and{" "}
          <strong>Full Stack MERN Developer</strong>. I specialize in building{" "}
          <strong>Decentralized Applications (dApps)</strong> and intelligent,
          scalable web systems. I’m deeply fascinated by how Web3, data, and
          modern algorithms can shape the future of decentralized tech,
          healthcare, and automation.
        </p>

        <p style={{ fontSize: "1.05rem", color: "rgba(226, 232, 240, 0.82)", marginBottom: "1rem" }}>
          Beyond writing smart contracts and full-stack code, I enjoy exploring design,
          experimenting with motion, and finding ways to blend{" "}
          <strong>artistic creativity</strong> with{" "}
          <strong>technical precision</strong>. My goal is to build solutions
          that not only perform — but also inspire.
        </p>

        <p style={{ fontSize: "1.02rem", color: "rgba(226, 232, 240, 0.76)", marginBottom: 0 }}>
          Currently a 4th-year B.Tech CSE student and Full Stack Developer experienced in
          designing, developing, and deploying Web3 dApps and production web applications
          using Solidity, TypeScript, and the MERN stack.
        </p>

        {/* --- Education Section --- */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          style={{ marginTop: "2.8rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "1.2rem" }}>
            <h3
              style={{
                fontSize: "1.6rem",
                margin: 0,
                background: "linear-gradient(90deg, var(--accent), var(--accent-3))",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Education Blocks
            </h3>
            <span className="mono" style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
              CHAIN // ACADEMIC_HISTORY
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.1rem",
            }}
          >
            {EDUCATION.map((edu) => (
              <Motion.div
                key={edu.code}
                className="web3-block"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                style={{
                  padding: "1.3rem 1.6rem",
                }}
              >
                <div className="web3-block-header" style={{ marginBottom: "12px", paddingBottom: "8px" }}>
                  <span className="web3-block-id">{edu.code}</span>
                  <span className="web3-badge">{edu.tag}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "1.1rem", flexWrap: "wrap" }}>
                  {edu.icon}
                  <div>
                    <h4
                      style={{
                        color: "var(--accent)",
                        margin: "0 0 0.3rem",
                        fontSize: "1.18rem",
                      }}
                    >
                      {edu.title}
                    </h4>
                    <p style={{ color: "rgba(255,255,255,0.88)", margin: "0 0 0.2rem" }}>
                      <strong>{edu.org}</strong>
                    </p>
                    <p className="mono" style={{ color: "var(--muted)", margin: 0, fontSize: "0.86rem" }}>
                      {edu.meta}
                    </p>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </Motion.div>
    </div>
  );
};

export default AboutMe;
