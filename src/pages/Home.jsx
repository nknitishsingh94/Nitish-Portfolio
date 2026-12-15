import React from 'react'
import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { Blocks, ArrowRight, ExternalLink, ShieldCheck, Layers, Cpu } from 'lucide-react'

// 🖼️ Import Assets
import photo from '../../public/IMG20250830164338.jpg'
import githubLogo from '../../public/github.png'
import linkedinLogo from '../../public/linkedin.png'
import gmailLogo from '../../public/gmail.png'
import whatsappLogo from '../../public/whatsapp.png'
import instagramLogo from '../../public/insta.png'
import facebookLogo from '../../public/facebook.png'

export default function Home() {
  const professions = [
    'Blockchain Developer',
    'Smart Contracts • Solidity',
    'Full Stack Developer - MERN',
    'Frontend Developer',
    'Backend Developer',
  ]

  const quickLinks = [
    { img: githubLogo, title: 'GitHub', link: 'https://github.com/Nitish78004' },
    { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/nitishsingh27' },
    { img: gmailLogo, title: 'Email', link: 'mailto:nknitishsingh92@gmail.com' },
    { img: whatsappLogo, title: 'WhatsApp', link: 'https://wa.me/+918795919866' },
    { img: instagramLogo, title: 'Instagram', link: 'https://www.instagram.com/nitish_nk_8795' },
    { img: facebookLogo, title: 'Facebook', link: 'https://www.facebook.com/nitish.singh.793931' },
  ]

  const architectureBlocks = [
    {
      id: 'BLK #01',
      tag: 'WEB3 & DAPPS',
      icon: <ShieldCheck size={18} color="var(--accent-3)" />,
      title: 'Decentralized Applications',
      desc: 'Building Ethereum smart contracts, MetaMask wallet-signature flows, and IPFS storage integrations with Solidity, Hardhat, and ethers.js v6.',
      pills: ['Solidity', 'Hardhat', 'Ethers.js', 'IPFS'],
    },
    {
      id: 'BLK #02',
      tag: 'FULL STACK & AI',
      icon: <Layers size={18} color="var(--accent)" />,
      title: 'MERN & TypeScript Systems',
      desc: 'Architecting responsive full-stack web apps, real-time WebRTC sanctuaries, and AI document intelligence platforms with clean APIs.',
      pills: ['TypeScript', 'Next.js', 'React', 'Node.js'],
    },
    {
      id: 'BLK #03',
      tag: 'FEATURED DAPP',
      icon: <Cpu size={18} color="#c4b5fd" />,
      title: 'LOR — Letter of Recommendation DApp',
      desc: 'Live on-chain academic LoR verification system on Sepolia with Student, Faculty Approver, and Owner Admin portals.',
      pills: ['Sepolia', 'MetaMask', 'Pinata'],
      live: 'https://lo-r-dapps.vercel.app/',
    },
  ]

  return (
    <section
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '3rem',
        alignItems: 'center',
        padding: '2.5rem 1.5rem 2.5rem',
        color: '#fff',
      }}
    >
      {/* --- Top Section: Photo + Info --- */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          width: '100%',
          maxWidth: '1220px',
          flexWrap: 'wrap',
          gap: '2.5rem',
        }}
      >
        {/* --- Left: Animated Glowing Photo --- */}
        <Motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            position: 'relative',
            flex: '0 1 340px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '326px',
              height: '326px',
              borderRadius: '50%',
              border: '2px dashed var(--accent)',
              opacity: 0.35,
            }}
          />
          <Motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative',
              borderRadius: '50%',
              overflow: 'hidden',
              width: '296px',
              height: '296px',
              boxShadow: '0 0 45px rgba(0, 229, 255, 0.24)',
              border: '3px solid var(--accent)',
              zIndex: 1,
            }}
          >
            <Motion.img
              src={photo}
              alt="Nitish Singh"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9 }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%',
              }}
            />
          </Motion.div>
        </Motion.div>

        {/* --- Right: Info Section --- */}
        <Motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            flex: '1 1 340px',
            maxWidth: '700px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div style={{ marginBottom: '0.85rem' }}>
            <span className="web3-badge web3-badge--emerald">
              <span className="web3-pulse-dot" />
              NODE_ACTIVE // WEB3 &amp; FULL-STACK BUILDER
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              margin: '0 0 0.45rem',
            }}
          >
            Hi, I’m{' '}
            <Motion.span
              animate={{ backgroundPositionX: ['0%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              style={{
                background: 'linear-gradient(90deg, var(--accent), var(--accent-3), var(--accent-2), var(--accent))',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                backgroundSize: '200%',
              }}
            >
              Nitish Singh
            </Motion.span>
          </h1>

          {/* --- Typing Animated Text --- */}
          <p
            className="mono"
            style={{
              fontSize: '0.98rem',
              color: 'var(--accent)',
              marginTop: '0.4rem',
              maxWidth: '100%',
              lineHeight: '1.75',
              fontWeight: 500,
              textShadow: '0 0 10px rgba(0, 229, 255, 0.2)',
            }}
          >
            {"Computer Science Engineer | Blockchain Developer | Full Stack Developer - MERN".split("").map((char, index) => (
              <Motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.08, delay: index * 0.025 }}
              >
                {char}
              </Motion.span>
            ))}
            <Motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              style={{
                display: 'inline-block',
                width: '3px',
                height: '1.1em',
                backgroundColor: 'var(--accent)',
                marginLeft: '6px',
                verticalAlign: 'middle',
                boxShadow: '0 0 8px var(--accent)',
              }}
            />
          </p>

          {/* --- Profession Tags --- */}
          <Motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.65rem',
              marginTop: '1rem',
            }}
          >
            {professions.map((role, i) => (
              <Motion.div
                key={i}
                whileHover={{
                  scale: 1.04,
                  borderColor: 'var(--accent)',
                  backgroundColor: 'rgba(0, 229, 255, 0.14)',
                }}
                transition={{ type: 'spring', stiffness: 240 }}
                className="web3-pill"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.84rem',
                  cursor: 'default',
                }}
              >
                {role}
              </Motion.div>
            ))}
          </Motion.div>

          {/* --- Primary CTA Buttons --- */}
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '1.35rem',
            }}
          >
            <Link to="/projects" className="web3-btn-primary">
              <Blocks size={17} /> Explore Project Blocks <ArrowRight size={16} />
            </Link>
            <a
              href="https://lo-r-dapps.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="web3-btn-outline"
            >
              <ExternalLink size={16} /> Launch LOR DApp
            </a>
          </Motion.div>

          {/* --- Web3 Info Blocks --- */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '0.85rem',
              marginTop: '1.4rem',
              width: '100%',
            }}
          >
            {[
              { code: '0x01 // NODE', label: '📍 Location', value: 'Lakshminagar, Delhi' },
              { code: '0x02 // STACK', label: '💼 Expertise', value: 'Web3, MERN & Problem Solving' },
              { code: '0x03 // PING', label: '📧 Contact', value: 'nknitishsingh92@gmail.com' },
            ].map((info) => (
              <Motion.div
                key={info.code}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 250 }}
                className="web3-block"
                style={{ padding: '12px 14px', borderRadius: '12px' }}
              >
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)', marginBottom: '4px' }}>
                  {info.code}
                </div>
                <strong style={{ fontSize: '0.92rem', display: 'block' }}>{info.label}</strong>
                <p
                  style={{
                    fontSize: '0.82rem',
                    color: 'rgba(226, 232, 240, 0.78)',
                    margin: '4px 0 0',
                    wordBreak: 'break-word',
                  }}
                >
                  {info.value}
                </p>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>
      </div>

      {/* --- Web3 Architecture & Highlight Blocks --- */}
      <Motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        style={{
          width: '100%',
          maxWidth: '1220px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '18px',
        }}
      >
        {architectureBlocks.map((block) => (
          <Motion.div
            key={block.id}
            whileHover={{ y: -5 }}
            className="web3-block"
            style={{ display: 'flex', flexDirection: 'column', padding: '20px' }}
          >
            <div className="web3-block-header">
              <span className="web3-block-id">
                {block.icon}
                {block.id}
              </span>
              <span className="web3-badge">{block.tag}</span>
            </div>

            <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem', color: '#fff' }}>{block.title}</h3>
            <p
              style={{
                margin: '0 0 14px',
                fontSize: '0.9rem',
                color: 'rgba(226, 232, 240, 0.74)',
                lineHeight: 1.55,
                flex: 1,
              }}
            >
              {block.desc}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {block.pills.map((pill) => (
                  <span key={pill} className="web3-pill" style={{ fontSize: '0.72rem', padding: '3px 8px' }}>
                    {pill}
                  </span>
                ))}
              </div>
              {block.live && (
                <a
                  href={block.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--accent-3)',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Open Live ↗
                </a>
              )}
            </div>
          </Motion.div>
        ))}
      </Motion.div>

      {/* --- Bottom Quick Links --- */}
      <Motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15 }}
        className="web3-block"
        style={{
          textAlign: 'center',
          padding: '18px 28px',
          width: '100%',
          maxWidth: '720px',
        }}
      >
        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', marginBottom: '6px' }}>
          0xFF // SOCIAL CHANNELS
        </div>
        <h2 style={{ fontSize: '1.25rem', margin: '0 0 14px' }}>Connect On-Chain &amp; Social</h2>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          {quickLinks.map((item, i) => (
            <Motion.a
              key={i}
              href={item.link}
              title={item.title}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 250 }}
            >
              <Motion.img
                src={item.img}
                alt={item.title}
                whileHover={{
                  filter: 'drop-shadow(0 0 15px var(--accent)) brightness(1.2)',
                }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  filter: 'brightness(0.92)',
                  border: '1px solid rgba(0, 229, 255, 0.28)',
                  transition: 'all 0.3s ease',
                }}
              />
            </Motion.a>
          ))}
        </div>
      </Motion.div>
    </section>
  )
}
