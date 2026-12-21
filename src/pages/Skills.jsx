import React, { useEffect, useRef } from "react";
import { motion as Motion } from "framer-motion";
import "./Skills.css";

const SKILLS = [
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "NodeJs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Solidity", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg" },
  { name: "Ethereum", logo: "https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25fa5/svg/color/eth.svg" },
  { name: "Bitcoin", logo: "https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25fa5/svg/color/btc.svg" },
];

const SKILL_BLOCKS = [
  {
    code: "BLK #01",
    tag: "WEB3 & BLOCKCHAIN",
    title: "Blockchain & Web3",
    items: ["Web3", "Solidity", "Hardhat", "Ethers.js v6", "Smart Contracts", "IPFS / Pinata", "MetaMask", "Sepolia Testnet"],
  },
  {
    code: "BLK #02",
    tag: "LANGUAGES",
    title: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Solidity", "Python", "Java"],
  },
  {
    code: "BLK #03",
    tag: "FRONTEND",
    title: "Web Technologies",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    code: "BLK #04",
    tag: "BACKEND",
    title: "Frameworks & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebRTC"],
  },
  {
    code: "BLK #05",
    tag: "STORAGE",
    title: "Databases & Tooling",
    items: ["MongoDB", "Supabase (SQL)", "MySQL", "Git & GitHub", "Vite"],
  },
  {
    code: "BLK #06",
    tag: "SYSTEM DESIGN & CORE",
    title: "System Design & Core",
    items: ["System Design", "Data Structures & Algorithms", "MERN Architecture", "OOP & DBMS", "Problem Solving", "Teamwork"],
  },
];

export default function Skills() {
  const stageRef = useRef();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const circles = Array.from(stage.querySelectorAll(".skill-circle"));
    const rect = stage.getBoundingClientRect();
    const placed = [];

    const isOverlapping = (x, y, size) =>
      placed.some((p) => {
        const dx = p.x - x;
        const dy = p.y - y;
        return Math.sqrt(dx * dx + dy * dy) < p.size / 2 + size / 2 + 28;
      });

    circles.forEach((circle) => {
      const size = circle.offsetWidth;
      let x;
      let y;
      let tries = 0;
      do {
        x = Math.random() * Math.max(20, rect.width - size - 20);
        y = Math.random() * Math.max(20, rect.height - size - 20);
        tries++;
      } while (isOverlapping(x, y, size) && tries < 150);

      placed.push({ x, y, size });
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      const dx = (Math.random() - 0.5) * 90;
      const dy = (Math.random() - 0.5) * 90;
      circle.animate(
        [{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }],
        {
          duration: 5000 + Math.random() * 2000,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    });
  }, []);

  return (
    <section className="skills-container" id="skills">
      {/* Header */}
      <Motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="web3-badge">
          <span className="web3-pulse-dot" />
          PROTOCOL &amp; TECH STACK MATRIX
        </span>
        <h2>
          Technical <span>Skill Blocks</span>
        </h2>
        <div className="skills-underline" />
        <p>
          Web3 smart contracts, decentralized protocols, and full-stack engineering tools powering my builds.
        </p>
      </Motion.div>

      {/* Floating Orbs Stage */}
      <Motion.div
        className="skills-stage"
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {SKILLS.map((s, i) => (
          <Motion.div
            key={s.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
            whileHover={{
              scale: 1.24,
              boxShadow: "0 0 32px 6px rgba(0, 229, 255, 0.42)",
              background: "rgba(0, 229, 255, 0.14)",
            }}
          >
            <Motion.img
              src={s.logo}
              alt={s.name}
              whileHover={{
                filter: "drop-shadow(0 0 12px rgba(0, 229, 255, 0.9)) brightness(1.4)",
                rotate: [0, 6, -6, 0],
                transition: { duration: 0.45 },
              }}
            />
            <span>{s.name}</span>
          </Motion.div>
        ))}
      </Motion.div>

      {/* Web3 Skill Blocks Grid */}
      <div className="skills-table">
        {SKILL_BLOCKS.map((block, index) => (
          <Motion.div
            key={block.code}
            className="skill-box"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
          >
            <div className="web3-block-header">
              <span className="web3-block-id">{block.code}</span>
              <span className="web3-badge">{block.tag}</span>
            </div>
            <h3>{block.title}</h3>
            <ul>
              {block.items.map((item) => (
                <Motion.li
                  key={item}
                  whileHover={{
                    borderColor: "var(--accent)",
                    color: "var(--accent-3)",
                  }}
                >
                  {item}
                </Motion.li>
              ))}
            </ul>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}
