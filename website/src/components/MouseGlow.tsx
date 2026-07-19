import { useEffect, useRef } from 'react'

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`
        glowRef.current.style.top = `${e.clientY}px`
      }
    }

    let raf: number
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15
      pos.current.y += (target.current.y - pos.current.y) * 0.15
      if (trailRef.current) {
        trailRef.current.style.left = `${pos.current.x}px`
        trailRef.current.style.top = `${pos.current.y}px`
      }
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove)
    raf = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'rgba(20, 184, 158, 0.9)',
          boxShadow: '0 0 12px 4px rgba(20, 184, 158, 0.4), 0 0 30px 8px rgba(20, 184, 158, 0.15)',
          transition: 'width 0.1s, height 0.1s',
        }}
      />
      <div
        ref={trailRef}
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid rgba(20, 184, 158, 0.2)',
          background: 'radial-gradient(circle, rgba(20, 184, 158, 0.06) 0%, transparent 70%)',
          transition: 'width 0.3s, height 0.3s',
        }}
      />
    </>
  )
}
