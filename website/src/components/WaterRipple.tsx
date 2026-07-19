import { useEffect, useCallback } from 'react'

interface Ripple {
  id: number
  x: number
  y: number
}

export default function WaterRipple() {
  const createRipple = useCallback((e: MouseEvent) => {
    const ripple = document.createElement('div')
    ripple.className = 'water-ripple'
    ripple.style.left = `${e.clientX}px`
    ripple.style.top = `${e.clientY}px`
    document.body.appendChild(ripple)

    const ring1 = document.createElement('div')
    ring1.className = 'water-ring water-ring-1'
    ring1.style.left = `${e.clientX}px`
    ring1.style.top = `${e.clientY}px`
    document.body.appendChild(ring1)

    const ring2 = document.createElement('div')
    ring2.className = 'water-ring water-ring-2'
    ring2.style.left = `${e.clientX}px`
    ring2.style.top = `${e.clientY}px`
    document.body.appendChild(ring2)

    setTimeout(() => {
      ripple.remove()
      ring1.remove()
      ring2.remove()
    }, 900)
  }, [])

  useEffect(() => {
    document.addEventListener('click', createRipple)
    return () => document.removeEventListener('click', createRipple)
  }, [createRipple])

  return null
}
