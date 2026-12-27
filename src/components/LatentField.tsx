'use client'

import { useEffect, useRef } from 'react'

interface Pulse {
  x: number
  y: number
  radius: number
  maxRadius: number
  speed: number
  strength: number
}

/**
 * Interactive Latent Field — a calm monochrome grid of precision crosshairs
 * that gently rotate toward the cursor while soft inference-wave pulses
 * ripple across the field. Zero external libs, pure DPR-sharp Canvas.
 */
export default function LatentField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let lastTime = 0
    let pulseTimer = 0
    let isInView = true
    let isDark = document.documentElement.classList.contains('dark')

    const mouse = { x: -9999, y: -9999, active: false }
    const pulses: Pulse[] = []

    const spacing = 48
    const halfArm = 4.2

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawnPulse = (x?: number, y?: number, strength = 1) => {
      if (pulses.length >= 4) pulses.shift()
      pulses.push({
        x: x ?? width * (0.2 + Math.random() * 0.6),
        y: y ?? height * (0.18 + Math.random() * 0.58),
        radius: 0,
        maxRadius: Math.max(width, height) * 0.42,
        speed: 95 + Math.random() * 45,
        strength,
      })
    }

    const drawFrame = (time: number) => {
      const dt = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 0.016)
      lastTime = time

      ctx.clearRect(0, 0, width, height)

      if (!reducedMotion) {
        pulseTimer += dt
        if (pulseTimer > 2.6) {
          pulseTimer = 0
          spawnPulse(undefined, undefined, 0.9)
        }

        for (let i = pulses.length - 1; i >= 0; i--) {
          pulses[i].radius += pulses[i].speed * dt
          if (pulses[i].radius >= pulses[i].maxRadius) {
            pulses.splice(i, 1)
          }
        }
      }

      const rgb = isDark ? '255,255,255' : '9,9,11'
      const baseAlpha = isDark ? 0.095 : 0.085

      const cols = Math.ceil(width / spacing) + 1
      const rows = Math.ceil(height / spacing) + 1
      const offsetX = ((width - (cols - 1) * spacing) / 2)
      const offsetY = ((height - (rows - 1) * spacing) / 2)

      const centerX = width * 0.5
      const centerY = height * 0.44
      const maxEdgeDist = Math.hypot(width * 0.56, height * 0.62)

      ctx.lineCap = 'round'

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * spacing
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing

          // Soft elliptical fade toward screen edges so typography stays dominant
          const edgeDist = Math.hypot((x - centerX) * 0.92, (y - centerY) * 1.08)
          const edgeFade = Math.max(0, 1 - Math.pow(edgeDist / maxEdgeDist, 1.85))
          if (edgeFade < 0.02) continue

          // Sum inference-wave ring activations at this grid coordinate
          let wave = 0
          for (let p = 0; p < pulses.length; p++) {
            const pulse = pulses[p]
            const dist = Math.hypot(x - pulse.x, y - pulse.y)
            const band = Math.abs(dist - pulse.radius)
            if (band < 68) {
              const lifeFade = 1 - pulse.radius / pulse.maxRadius
              wave += Math.cos((band / 68) * (Math.PI / 2)) * lifeFade * pulse.strength
            }
          }

          // Subtle cursor focus field (magnetic rotation + illumination)
          let cursorInfluence = 0
          let angle = wave * 0.55
          if (mouse.active) {
            const dx = mouse.x - x
            const dy = mouse.y - y
            const md = Math.hypot(dx, dy)
            if (md < 180) {
              cursorInfluence = Math.pow(1 - md / 180, 1.6)
              angle = Math.atan2(dy, dx) * cursorInfluence + angle * (1 - cursorInfluence)
            }
          }

          // Gentle idle phase breathing so even between pulses it feels alive
          const breathe = reducedMotion
            ? 0
            : Math.sin(time * 0.0009 + c * 0.35 + r * 0.28) * 0.02

          const alpha = Math.min(
            isDark ? 0.58 : 0.48,
            (baseAlpha + breathe + wave * 0.26 + cursorInfluence * 0.36) * edgeFade
          )
          if (alpha <= 0.01) continue

          const arm = halfArm + wave * 2.2 + cursorInfluence * 2.6
          const lw = 1 + wave * 0.45 + cursorInfluence * 0.5

          ctx.save()
          ctx.translate(x, y)
          if (angle !== 0) ctx.rotate(angle)
          ctx.strokeStyle = `rgba(${rgb},${alpha.toFixed(3)})`
          ctx.lineWidth = lw
          ctx.beginPath()
          ctx.moveTo(-arm, 0)
          ctx.lineTo(arm, 0)
          ctx.moveTo(0, -arm)
          ctx.lineTo(0, arm)
          ctx.stroke()
          ctx.restore()
        }
      }

      // Draw tiny crisp traveling node dots along wave origins
      for (let p = 0; p < pulses.length; p++) {
        const pulse = pulses[p]
        const lifeFade = 1 - pulse.radius / pulse.maxRadius
        const ringAlpha = (isDark ? 0.14 : 0.1) * lifeFade * pulse.strength
        if (ringAlpha <= 0.005) continue
        ctx.strokeStyle = `rgba(${rgb},${ringAlpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      if (!reducedMotion && isInView && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame)
      } else {
        rafId = 0
      }
    }

    const startLoop = () => {
      if (!reducedMotion && isInView && !document.hidden && !rafId) {
        lastTime = 0
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isInView) return
      const rect = canvas.getBoundingClientRect()
      const nx = e.clientX - rect.left
      const ny = e.clientY - rect.top
      if (nx >= -40 && nx <= rect.width + 40 && ny >= -40 && ny <= rect.height + 40) {
        mouse.x = nx
        mouse.y = ny
        mouse.active = true
      } else {
        mouse.active = false
      }
    }

    const onPointerLeave = () => {
      mouse.active = false
    }

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion || !isInView) return
      const rect = canvas.getBoundingClientRect()
      const nx = e.clientX - rect.left
      const ny = e.clientY - rect.top
      if (nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height) {
        spawnPulse(nx, ny, 1.15)
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true
        if (isInView) {
          startLoop()
        } else {
          mouse.active = false
          stopLoop()
        }
      },
      { threshold: 0 }
    )
    io.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark')
      if (reducedMotion) drawFrame(performance.now())
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    resize()
    if (!reducedMotion) {
      spawnPulse(width * 0.68, height * 0.36, 0.95)
    }
    rafId = window.requestAnimationFrame(drawFrame)

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      stopLoop()
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      themeObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  )
}
