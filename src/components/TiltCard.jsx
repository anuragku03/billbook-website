import React, { useRef, useState } from 'react'

/**
 * Lightweight interactive CSS 3D mouse-tilt wrapper with subtle specular sheen.
 * Respects touch devices and prefers-reduced-motion gracefully via CSS.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
  style,
}) {
  const ref = useRef(null)
  const [transform, setTransform] = useState('')
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * maxTilt * 2
    const ry = (px - 0.5) * maxTilt * 2
    setTransform(
      `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(8px)`
    )
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, active: true })
    }
  }

  const handleLeave = () => {
    setTransform('')
    if (glare) {
      setGlarePos((prev) => ({ ...prev, active: false }))
    }
  }

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: transform || undefined,
      }}
    >
      {children}
      {glare && (
        <span
          className={`tilt-glare${glarePos.active ? ' active' : ''}`}
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.22), transparent 55%)`,
          }}
        />
      )}
    </div>
  )
}
