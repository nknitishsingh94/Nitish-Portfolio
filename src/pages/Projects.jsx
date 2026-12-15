import React, { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { Github, ExternalLink, Blocks } from 'lucide-react'

const PROJECTS = [
  {
    title: '⛓️ LOR — Decentralized LoR DApp',
    category: 'web3',
    chainTag: 'ETHEREUM • SEPOLIA',
    desc: 'A decentralized Letter of Recommendation (LoR) platform built with Solidity smart contracts, Hardhat, and ethers.js v6. Features MetaMask wallet-signature role login (Student, Faculty Approver, Owner Admin), on-chain student registration & LoR approvals, and IPFS document storage via Pinata.',
    tech: ['Solidity', 'Hardhat', 'React', 'Ethers.js v6', 'IPFS / Pinata', 'MetaMask', 'Sepolia'],
    live: 'https://lo-r-dapps.vercel.app/',
    code: 'https://github.com/nknitishsingh94/LoR-Dapps'
  },
  {
    title: '💜 Vibely (Website & App)',
    category: 'fullstack',
    chainTag: 'NEXT.JS • WEBRTC',
    desc: 'An intimate, zero-noise private sanctuary app and website for two souls to sync. Built with TypeScript and Next.js, featuring real-time messaging, Little Notes, audio tracks & song sharing, moments vault, and private voice/video calls.',
    ss: '/vibely.jpg',
    tech: ['TypeScript', 'Next.js', 'React', 'Capacitor', 'Tailwind CSS', 'Supabase', 'WebRTC'],
    live: 'https://vibely-sigma-roan.vercel.app/',
    code: 'https://github.com/nknitishsingh94/vibely'
  },
  {
    title: '⚖️ Legel AI (Wakalat AI)',
    category: 'ai',
    chainTag: 'AI • LEGALTECH',
    desc: 'An advanced AI legal intelligence platform featuring contract analysis, split-screen agreement comparison, automated legal drafting studio, and intelligent document workflows.',
    ss: '/legel-ai.jpg',
    tech: ['React', 'FastAPI', 'Python', 'Supabase', 'Tailwind CSS', 'Vite'],
    live: 'https://legel-ai.vercel.app/',
    code: 'https://github.com/nknitishsingh94/Legel_AI'
  },
  {
    title: '📊 Report Matching & Reconciliation Tool',
    category: 'ai',
    chainTag: 'ANALYTICS • DATA',
    desc: 'An automated enterprise report reconciliation and data matching web app designed to cross-verify master reports against multiple sub-reports with discrepancy detection and analytics.',
    ss: '/report-matching.jpg',
    tech: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Vite', 'CSV Parser'],
    live: 'https://report-matching-luke.vercel.app/',
    code: 'https://github.com/nknitishsingh94/Report-Matching-tool'
  },
  {
    title: '🏠 PropertyX (Real-estate Project)',
    category: 'fullstack',
    chainTag: 'MERN • MARKETPLACE',
    desc: 'A premium MERN-stack real estate marketplace featuring property listings, advanced search filters, user profiles, and agent contact options.',
    ss: '/ISL.png',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    live: 'https://property-x-seven.vercel.app/',
    code: 'https://github.com/nknitishsingh94/PropertyX'
  },
  {
    title: '⚡ Smart100X Automation',
    category: 'ai',
    chainTag: 'AUTOMATION • SAAS',
    desc: 'A feature-rich workflow and process automation website designed to streamline tasks, manage schedules, and optimize business processes.',
    ss: '/automation.jpg',
    tech: ['React', 'Node.js', 'Express.js', 'Supabase', 'REST APIs', 'Tailwind CSS'],
    live: 'https://dm-automation-alpha.vercel.app',
    code: 'https://github.com/nknitishsingh94/DM-Automation'
  },
  {
    title: '💼 Portfolio Website',
    category: 'fullstack',
    chainTag: 'REACT • WEB3 UI',
    desc: 'A modern and responsive portfolio built with React and Framer Motion, showcasing Web3 and full-stack projects, skills, and achievements with interactive block UI.',
    ss: '/portfolio.jpg',
    tech: ['React', 'Framer Motion', 'CSS'],
    live: 'https://nitish-portfolio-azure.vercel.app/',
    code: 'https://github.com/nknitishsingh94/Nitish-Portfolio'
  },
  {
    title: '☕ BrewHaven Cafe',
    category: 'fullstack',
    chainTag: 'REACT • FRONTEND',
    desc: 'A beautifully designed, fully responsive restaurant and specialty cafe website with an interactive menu, reservation booking, and custom customer reviews.',
    ss: '/cafe.jpg',
    tech: ['React', 'Framer Motion', 'CSS'],
    live: 'https://cafe-and-cake-bakery.vercel.app',
    code: 'https://github.com/nknitishsingh94/Cafe-and-Cake-Bakery'
  },
  {
    title: '✨ NfGlance (Mehndi Artist Portfolio)',
    category: 'fullstack',
    chainTag: 'REACT • SHOWCASE',
    desc: 'A vibrant portfolio showcase website for a professional Mehndi artist, showcasing design galleries across multiple categories (Bridal, Festive) and integrated booking requests.',
    ss: '/mehndi.jpg',
    tech: ['React', 'Framer Motion', 'CSS'],
    live: 'https://mehandi-website-pi.vercel.app',
    code: 'https://github.com/nknitishsingh94/Mehandi-Website'
  }
]

const FILTERS = [
  { id: 'all', label: 'All Blocks' },
  { id: 'web3', label: 'Web3 / DApps' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'fullstack', label: 'Full Stack' },
]

const getScreenshotUrl = (project) => {
  const genericImages = ['/portfolio.jpg', '/automation.jpg', '/cafe.jpg', '/mehndi.jpg']
  if (project.ss && !genericImages.includes(project.ss)) {
    return project.ss
  }
  if (project.live && project.live !== '#' && project.live.startsWith('http')) {
    return `https://v1.screenshot.11ty.dev/${encodeURIComponent(project.live)}/large/`
  }
  return '/portfolio.jpg'
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter)

  const web3Count = PROJECTS.filter((p) => p.category === 'web3').length
  const aiCount = PROJECTS.filter((p) => p.category === 'ai').length

  return (
    <Motion.section
      className="container"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      id="projects"
      style={{ padding: '44px 20px 70px', maxWidth: '1220px', margin: '0 auto' }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '34px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
          <span className="web3-badge">
            <span className="web3-pulse-dot" />
            ON-CHAIN &amp; FULL-STACK BLOCKS
          </span>
        </div>

        <Motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            color: '#fff',
            fontSize: 'clamp(2rem, 4vw, 2.7rem)',
            margin: '0 0 12px',
            letterSpacing: '0.04em',
          }}
        >
          Deployed <span style={{ color: 'var(--accent)' }}>Project Blocks</span>
        </Motion.h2>
        <p style={{ fontSize: '1.05rem', color: 'var(--muted)', maxWidth: '660px', margin: '0 auto' }}>
          Decentralized applications, AI tools, and production full-stack builds engineered as modular blocks.
        </p>
      </div>

      {/* Web3 Metrics Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '14px',
          marginBottom: '28px',
        }}
      >
        {[
          { code: '0x01', label: 'Verified Blocks', value: `${PROJECTS.length} Live Builds` },
          { code: '0x02', label: 'Web3 / Smart Contracts', value: `${web3Count} DApp (Sepolia + IPFS)` },
          { code: '0x03', label: 'AI & Automation', value: `${aiCount} Intelligent Tools` },
          { code: '0x04', label: 'Core Architecture', value: 'Solidity • MERN • Next.js' },
        ].map((stat) => (
          <div key={stat.code} className="web3-block" style={{ padding: '14px 16px' }}>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', marginBottom: '4px' }}>
              {stat.code} // {stat.label}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: '#fff' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter Blocks */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          marginBottom: '34px',
        }}
      >
        {FILTERS.map((f) => {
          const isSelected = activeFilter === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              style={{
                padding: '9px 18px',
                borderRadius: '10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: isSelected
                  ? '1px solid var(--accent)'
                  : '1px solid rgba(0, 229, 255, 0.16)',
                background: isSelected
                  ? 'linear-gradient(90deg, rgba(0, 229, 255, 0.2), rgba(124, 58, 237, 0.25))'
                  : 'rgba(10, 15, 29, 0.72)',
                color: isSelected ? '#fff' : 'var(--muted)',
                boxShadow: isSelected ? '0 0 18px rgba(0, 229, 255, 0.16)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              {f.label}
            </button>
          )
        })}
      </div>

      {/* Project Blocks Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
          gap: '26px',
        }}
      >
        {filteredProjects.map((p, idx) => (
          <Motion.div
            key={p.title}
            className="web3-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, margin: '-40px' }}
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Web3 Block Metadata Header */}
            <div className="web3-block-header">
              <span className="web3-block-id">
                <Blocks size={14} />
                BLK #{String(idx + 1).padStart(2, '0')}
              </span>
              <span
                className={
                  p.category === 'web3'
                    ? 'web3-badge web3-badge--emerald'
                    : p.category === 'ai'
                      ? 'web3-badge web3-badge--violet'
                      : 'web3-badge'
                }
              >
                <span className="web3-pulse-dot" />
                {p.chainTag}
              </span>
            </div>

            {/* Image Container */}
            <div
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative',
                marginBottom: '18px',
                border: '1px solid rgba(0, 229, 255, 0.14)',
                background: '#060a14',
              }}
            >
              <img
                src={getScreenshotUrl(p)}
                alt={p.title}
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = 'true'
                    e.currentTarget.src = '/portfolio.jpg'
                  }
                }}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  display: 'block',
                  transition: 'transform 0.45s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'scale(1.04)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(6, 10, 20, 0.85) 0%, rgba(6, 10, 20, 0) 55%)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Content */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3
                style={{
                  fontSize: '1.22rem',
                  fontWeight: 700,
                  color: '#fff',
                  margin: '0 0 10px',
                  letterSpacing: '0.02em',
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'rgba(226, 232, 240, 0.72)',
                  margin: '0 0 18px',
                  lineHeight: 1.55,
                  flex: 1,
                }}
              >
                {p.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {p.tech.map((t) => (
                  <span key={t} className="web3-pill">
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="web3-btn-outline"
                  style={{ flex: 1, padding: '10px 0', fontSize: '0.9rem' }}
                >
                  <Github size={16} /> Code
                </a>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="web3-btn-primary"
                  style={{ flex: 1, padding: '10px 0', fontSize: '0.9rem' }}
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  )
}
