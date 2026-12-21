import React, { useRef, useState } from 'react'

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function DraggableCard({
  children,
  className = '',
  bounds = { minX: -110, maxX: 90, minY: -90, maxY: 110 },
  title,
  ariaLabel,
  style,
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef(null)

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // ignore if capture unavailable
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    const state = dragState.current
    if (!state || state.pointerId !== e.pointerId) return
    const nextX = clamp(state.originX + (e.clientX - state.startX), bounds.minX, bounds.maxX)
    const nextY = clamp(state.originY + (e.clientY - state.startY), bounds.minY, bounds.maxY)
    setPos({ x: nextX, y: nextY })
  }

  const endDrag = (e) => {
    const state = dragState.current
    if (!state || state.pointerId !== e.pointerId) return
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // ignore if already released
    }
    dragState.current = null
    setIsDragging(false)
  }

  const handleDoubleClick = () => {
    setPos({ x: 0, y: 0 })
  }

  const classes = [className, 'draggable-card', isDragging ? 'is-dragging' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      style={{
        ...style,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      title={title}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={handleDoubleClick}
    >
      {children}
    </div>
  )
}
