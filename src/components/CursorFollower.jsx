import React, { useEffect, useRef } from 'react'

export default function CursorFollower() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const points = []
    const sparkles = []
    let lastX = null
    let lastY = null
    let rafId = null

    const getPalette = () => {
      const theme = document.documentElement.getAttribute('data-theme')
      if (theme === 'white') {
        return {
          ribbonStart: 'rgba(15, 23, 42, 0)',
          ribbonMid: 'rgba(71, 85, 105, 0.35)',
          ribbonEnd: 'rgba(15, 23, 42, 0.72)',
          sparkColors: ['#0f172a', '#475569', '#94a3b8'],
          glow: 'rgba(15, 23, 42, 0.14)',
        }
      }
      if (theme === 'gray') {
        return {
          ribbonStart: 'rgba(156, 163, 175, 0)',
          ribbonMid: 'rgba(209, 213, 219, 0.5)',
          ribbonEnd: 'rgba(243, 244, 246, 0.9)',
          sparkColors: ['#f3f4f6', '#d1d5db', '#9ca3af'],
          glow: 'rgba(229, 231, 235, 0.3)',
        }
      }
      return {
        ribbonStart: 'rgba(124, 58, 237, 0)',
        ribbonMid: 'rgba(0, 229, 255, 0.5)',
        ribbonEnd: 'rgba(0, 255, 163, 0.92)',
        sparkColors: ['#00e5ff', '#00ffa3', '#ffffff', '#a78bfa'],
        glow: 'rgba(0, 229, 255, 0.45)',
      }
    }

    const spawnSparkle = (x, y, vx, vy, colors) => {
      if (sparkles.length > 36) return
      sparkles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.4 - vx * 0.05,
        vy: (Math.random() - 0.5) * 1.4 - vy * 0.05,
        size: 3 + Math.random() * 4.5,
        life: 1,
        decay: 0.028 + Math.random() * 0.02,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.08,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const drawStar = (x, y, r, rot, color, alpha) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.globalAlpha = Math.max(0, alpha)
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0, -r)
      ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0)
      ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r)
      ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0)
      ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      const vx = lastX === null ? 0 : x - lastX
      const vy = lastY === null ? 0 : y - lastY
      const dist = Math.hypot(vx, vy)
      lastX = x
      lastY = y

      points.push({ x, y, life: 1 })
      if (points.length > 26) points.shift()

      if (dist > 6 && Math.random() > 0.35) {
        const { sparkColors } = getPalette()
        spawnSparkle(x, y, vx, vy, sparkColors)
      }
    }

    const onLeave = () => {
      lastX = null
      lastY = null
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      const palette = getPalette()

      // Fade trail points
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.045
        if (points[i].life <= 0) points.splice(i, 1)
      }

      // Draw silky tapered comet ribbon
      if (points.length > 2) {
        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1]
          const p1 = points[i]
          const t = i / points.length
          const alpha = Math.max(0, p1.life * t)

          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.lineWidth = Math.max(0.8, t * 5.2 * p1.life)

          const grad = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y)
          grad.addColorStop(0, palette.ribbonMid)
          grad.addColorStop(1, palette.ribbonEnd)
          ctx.strokeStyle = grad
          ctx.globalAlpha = alpha
          ctx.shadowBlur = 10 * t
          ctx.shadowColor = palette.glow
          ctx.stroke()
        }
        ctx.restore()
      }

      // Draw & update subtle 4-point sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i]
        s.x += s.vx
        s.y += s.vy
        s.rot += s.vRot
        s.life -= s.decay
        if (s.life <= 0) {
          sparkles.splice(i, 1)
          continue
        }
        drawStar(s.x, s.y, s.size * s.life, s.rot, s.color, s.life)
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas ref={canvasRef} className="cursor-canvas" aria-hidden="true" />
}
