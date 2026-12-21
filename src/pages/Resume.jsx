import React from "react";
import { motion as Motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="container" style={{ padding: "40px 0 60px" }}>
      <Motion.div
        className="web3-block"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        style={{
          padding: "32px clamp(18px, 4vw, 34px)",
          color: "#e5e5e5",
        }}
      >
        <div className="web3-block-header">
          <span className="web3-block-id">0x01 // VERIFIED RESUME</span>
          <span className="web3-badge web3-badge--emerald">
            <span className="web3-pulse-dot" />
            B.TECH CSE (2022–2026)
          </span>
        </div>

        <Motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          style={{ fontSize: 30, color: "var(--accent)", margin: "0 0 6px" }}
        >
          📄 Resume
        </Motion.h2>

        <Motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ color: "var(--muted)", margin: "0 0 24px" }}
        >
          A structured Web3 &amp; full-stack snapshot of my experience, builds, and credentials.
        </Motion.p>

        {/* Profile Header Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            padding: "22px 20px",
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "var(--accent)", margin: "0 0 6px" }}>
              👨‍💻 Nitish Singh
            </h3>
            <p style={{ margin: "6px 0", fontSize: 15, color: "#e2e8f0" }}>
              4th Year B.Tech — Computer Science and Engineering | R.R Group of Institutions
            </p>
            <p className="mono" style={{ margin: "6px 0", fontSize: 13, color: "var(--muted)" }}>
              📍 Lakshminagar, Delhi
            </p>
            <p className="mono" style={{ margin: "6px 0 0", fontSize: 13, color: "var(--muted)" }}>
              ✉️ nknitishsingh92@gmail.com | 📞 (+91) 8795919866
            </p>
          </div>

          <Motion.div
            whileHover={{ scale: 1.02 }}
            className="web3-block"
            style={{
              background: "linear-gradient(135deg, rgba(0, 229, 255, 0.12), rgba(10, 15, 29, 0.9))",
              borderRadius: 12,
              padding: "14px 18px",
              maxWidth: 400,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>
              // ABOUT ME / SUMMARY
            </strong>
            <p style={{ margin: "8px 0 0", color: "#cbd5e1" }}>
              Enthusiastic and detail-oriented Blockchain &amp; MERN Stack Developer with hands-on experience in building decentralized apps (dApps), smart contracts, and responsive full-stack web applications using Solidity, TypeScript, React.js, Node.js, Express.js, and MongoDB.
            </p>
          </Motion.div>
        </Motion.div>

        {/* Achievements / Certifications Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{ marginTop: 26, padding: "20px 22px" }}
        >
          <div className="web3-block-header">
            <span className="web3-block-id">BLK #01 // CREDENTIALS</span>
            <span className="web3-badge">ACHIEVEMENTS</span>
          </div>
          <h4 style={{ fontSize: 20, color: "var(--accent)", margin: "0 0 12px" }}>
            🏅 Achievements &amp; Certifications
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.9 }}>
            <li>
              ⛓️ <strong>Completed Blockchain &amp; Web3 Course</strong> — Tutedude{" "}
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
                (10 Dec 2026 • ID: TD-NITI-WB-2144)
              </span>
              <a
                href="/certs/Web3.png"
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ color: "var(--accent)", textDecoration: "none", marginLeft: 6, fontSize: 13 }}
              >
                [View Certificate ↗]
              </a>
            </li>
            <li style={{ marginTop: 8 }}>
              🧩 <strong>Completed System Design Course</strong> — Tutedude{" "}
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
                (12 Dec 2026 • ID: TD-NITI-SD-1826)
              </span>
              <a
                href="/certs/system_design.png"
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ color: "var(--accent)", textDecoration: "none", marginLeft: 6, fontSize: 13 }}
              >
                [View Certificate ↗]
              </a>
            </li>
            <li style={{ marginTop: 8 }}>
              ✨ <strong>Completed MERN</strong> — TECHPILE Technology Pvt. Ltd
            </li>
            <li style={{ marginTop: 8 }}>
              🐍 <strong>Completed Python Workshop</strong> — Internshala{" "}
              <a
                href="https://trainings.internshala.com/s/v/3449397/8caff99b"
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ color: "var(--accent)", textDecoration: "none", marginLeft: 6, fontSize: 13 }}
              >
                [View Credential ↗]
              </a>
            </li>
            <li style={{ marginTop: 8 }}>
              💡 <strong>Solved 100+ problems on LeetCode</strong>{" "}
              <a
                href="https://leetcode.com/u/nitishsingh78004/"
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ color: "var(--accent)", textDecoration: "none", marginLeft: 6, fontSize: 13 }}
              >
                [LeetCode Profile ↗]
              </a>
            </li>
            <li style={{ marginTop: 8 }}>
              ⭐ <strong>4-Star Coder in Python</strong> — HackerRank{" "}
              <a
                href="https://www.hackerrank.com/profile/nknitishsingh92"
                target="_blank"
                rel="noreferrer"
                className="mono"
                style={{ color: "var(--accent)", textDecoration: "none", marginLeft: 6, fontSize: 13 }}
              >
                [HackerRank Profile ↗]
              </a>
            </li>
          </ul>
        </Motion.div>

        {/* Experience & Internships Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ marginTop: 24, padding: "20px 22px" }}
        >
          <div className="web3-block-header">
            <span className="web3-block-id">BLK #02 // WORK &amp; TRAINING</span>
            <span className="web3-badge web3-badge--emerald">EXPERIENCE</span>
          </div>
          <h4 style={{ fontSize: 20, color: "var(--accent)", margin: "0 0 12px" }}>
            💼 Experience &amp; Internships
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <strong>Flutter Developer Trainee</strong> — Online Platform - Tutedude <br />
              <span className="mono" style={{ color: "var(--accent-3)", fontSize: 12 }}>Ongoing</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>Full Stack Developer Intern</strong> — The Getnow Company (Remote) <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>6 Months • Completed</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>Blockchain Development Trainee</strong> — Chroma Campus, Delhi <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>4 Months • Completed</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>Blockchain &amp; Web3 Trainee</strong> — Online Platform - Tutedude <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>Completed (10 Dec 2026 • TD-NITI-WB-2144)</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>System Design Trainee</strong> — Online Platform - Tutedude <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>Completed (12 Dec 2026 • TD-NITI-SD-1826)</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>MERN Stack Development Intern</strong> — Techpile Technology Pvt. Ltd <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>2 Months • Completed</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>Web Development Intern</strong> — Internshala <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>Completed</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>Python Intern</strong> — Internshala <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>Completed</span>
            </li>
          </ul>
        </Motion.div>

        {/* Education Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{ marginTop: 24, padding: "20px 22px" }}
        >
          <div className="web3-block-header">
            <span className="web3-block-id">BLK #03 // ACADEMICS</span>
            <span className="web3-badge">EDUCATION</span>
          </div>
          <h4 style={{ fontSize: 20, color: "var(--accent)", margin: "0 0 12px" }}>
            🎓 Education
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <strong>B.Tech | R.R Group of Institutions, Lucknow</strong> (2022–2026) <br />
              <span style={{ color: "#cbd5e1" }}>Field of Study: Computer Science and Engineering</span> <br />
              <span className="mono" style={{ color: "var(--accent)", fontSize: 13 }}>Current CGPA: 7.4 CGPA</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>12th | J. Inter College (U.P Board)</strong> (2020–2022) <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 13 }}>Aggregate: 74%</span>
            </li>
            <li style={{ marginTop: 10 }}>
              <strong>10th | J. Inter College (U.P Board)</strong> (2018–2020) <br />
              <span className="mono" style={{ color: "var(--muted)", fontSize: 13 }}>Aggregate: 78%</span>
            </li>
          </ul>
        </Motion.div>

        {/* Key Projects Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ marginTop: 24, padding: "20px 22px" }}
        >
          <div className="web3-block-header">
            <span className="web3-block-id">BLK #04 // DEPLOYMENTS</span>
            <span className="web3-badge web3-badge--violet">KEY PROJECTS</span>
          </div>
          <h4 style={{ fontSize: 20, color: "var(--accent)", margin: "0 0 12px" }}>
            🚀 Key Projects
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.9 }}>
            <li>
              ⛓️ <strong>LOR — Decentralized Letter of Recommendation DApp:</strong> Ethereum DApp for on-chain student registration, faculty LoR approvals, wallet-signature role authentication, and IPFS document storage via Pinata.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(Solidity, Hardhat, React, Ethers.js v6, IPFS, Sepolia)</span>{" "}
              <a href="https://lo-r-dapps.vercel.app/" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live DApp ↗]</a>
            </li>
            <li style={{ marginTop: 12 }}>
              ⚡ <strong>Smart100X (Automation and Scheduling Website):</strong> Designed to help businesses automate customer engagement, increase lead conversions, reduce manual effort, and manage all customer interactions from a centralized platform.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(MERN + Supabase)</span>{" "}
              <a href="https://dm-automation-alpha.vercel.app" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live Demo ↗]</a>
            </li>
            <li style={{ marginTop: 12 }}>
              🏠 <strong>Real-Estate Website (PropertyX):</strong> Developed a secure and efficient Real-Estate marketplace using MERN with advanced search filters and agent workflows.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(MERN)</span>{" "}
              <a href="https://property-x-seven.vercel.app" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live Demo ↗]</a>
            </li>
            <li style={{ marginTop: 12 }}>
              💜 <strong>Vibely Chat and Calling Website:</strong> Built to help connect privately and chat in real time with voice/video calls.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(TypeScript, Next.js, WebRTC)</span>{" "}
              <a href="https://vibely-sigma-roan.vercel.app" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live Demo ↗]</a>
            </li>
            <li style={{ marginTop: 12 }}>
              ⚖️ <strong>Legel-AI Website:</strong> Provides informational legal assistance, contract analysis, and automated legal drafting.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(React.js, FastAPI, Python, Supabase)</span>{" "}
              <a href="https://legel-ai.vercel.app" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live Demo ↗]</a>
            </li>
            <li style={{ marginTop: 12 }}>
              📊 <strong>Report-Matching Website:</strong> Developed a tool to compare master reports with multiple smaller reports using Caller IDs, extension numbers, and date-wise records.{" "}
              <span className="mono" style={{ color: "var(--accent)", fontSize: 12 }}>(React.js, Node.js, Express)</span>{" "}
              <a href="https://report-matching-luke.vercel.app" target="_blank" rel="noreferrer" className="mono" style={{ color: "var(--accent-3)", textDecoration: "none", fontSize: 13 }}>[Live Demo ↗]</a>
            </li>
          </ul>
        </Motion.div>

        {/* Skills Block */}
        <Motion.div
          className="web3-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          style={{ marginTop: 24, padding: "20px 22px" }}
        >
          <div className="web3-block-header">
            <span className="web3-block-id">BLK #05 // CAPABILITIES</span>
            <span className="web3-badge">SKILLS</span>
          </div>
          <h4 style={{ fontSize: 20, color: "var(--accent)", margin: "0 0 12px" }}>⚙️ Skills</h4>

          <div style={{ marginBottom: 16 }}>
            <p className="mono" style={{ color: "var(--muted)", fontSize: 12, margin: "0 0 8px" }}>
              // HARD SKILLS
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                "Web3",
                "System Design",
                "Solidity",
                "Hardhat",
                "Ethers.js v6",
                "IPFS / Pinata",
                "TypeScript",
                "MERN Stack",
                "React.js",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Supabase (SQL)",
                "Python",
                "Git & GitHub",
                "DSA",
                "OOP",
                "DBMS",
              ].map((skill) => (
                <Motion.span
                  key={skill}
                  className="web3-pill"
                  whileHover={{ scale: 1.06, borderColor: "var(--accent)" }}
                >
                  {skill}
                </Motion.span>
              ))}
            </div>
          </div>

          <div>
            <p className="mono" style={{ color: "var(--muted)", fontSize: 12, margin: "0 0 8px" }}>
              // SOFT SKILLS
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                "Problem Solving",
                "Collaboration",
                "Adaptability",
                "Time Management",
                "Leadership",
                "Critical Thinking",
              ].map((skill) => (
                <Motion.span
                  key={skill}
                  className="web3-pill"
                  whileHover={{ scale: 1.06, borderColor: "var(--accent)" }}
                >
                  {skill}
                </Motion.span>
              ))}
            </div>
          </div>
        </Motion.div>

        {/* Coding & Social Profiles */}
        <Motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 20,
            marginTop: 32,
          }}
        >
          {[
            { name: "🏆 LeetCode", link: "https://leetcode.com/u/nitishsingh78004/" },
            { name: "⭐ HackerRank", link: "https://www.hackerrank.com/profile/nknitishsingh92" },
            { name: "💻 GitHub", link: "https://github.com/Nitish78004" },
            { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/nitishsingh27/" },
          ].map((site) => (
            <Motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.06 }}
              className="web3-btn-outline"
              style={{ padding: "8px 16px", fontSize: 14 }}
            >
              {site.name}
            </Motion.a>
          ))}
        </Motion.div>

        {/* PDF Viewer */}
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          style={{
            marginTop: 36,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid var(--border-block)",
          }}
        >
          <iframe
            src="/Nitish-Resume-main.pdf"
            title="Nitish Singh Resume"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#0b101d",
            }}
          />
        </Motion.div>

        {/* Download Button */}
        <div style={{ marginTop: 20 }}>
          <a
            href="/Nitish-Resume-main.pdf"
            download
            className="web3-btn-primary"
          >
            ⬇️ Download Resume PDF
          </a>
        </div>
      </Motion.div>
    </section>
  );
}
