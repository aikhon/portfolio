import { useEffect, useRef } from 'react'

// Snow falls only in winter months (December to February).
const WINTER_MONTHS = [11, 0, 1]

function isWinter(date = new Date()) {
  return WINTER_MONTHS.includes(date.getMonth())
}

function createFlake(width, height, anywhere) {
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -4,
    radius: 0.8 + Math.random() * 1.8,
    speed: 18 + Math.random() * 32,
    sway: 8 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.35 + Math.random() * 0.5,
  }
}

export function Snow() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!canvas || !isWinter() || !window.requestAnimationFrame) return

    const context = canvas.getContext('2d')
    if (!context) return

    let flakes = []
    let width = 0
    let height = 0
    let color = ''
    let frame = 0
    let last = 0

    function readColor() {
      color = getComputedStyle(document.documentElement).getPropertyValue('--snow').trim() || '#ffffff'
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(140, Math.round((width * height) / 12000))
      flakes = Array.from({ length: count }, () => createFlake(width, height, true))
    }

    function draw(time) {
      const delta = Math.min((time - last) / 1000, 0.05)
      last = time
      context.clearRect(0, 0, width, height)
      context.fillStyle = color
      for (const flake of flakes) {
        flake.y += flake.speed * delta
        flake.phase += delta
        const x = flake.x + Math.sin(flake.phase) * flake.sway
        if (flake.y > height + 4) Object.assign(flake, createFlake(width, height, false))
        context.globalAlpha = flake.opacity
        context.beginPath()
        context.arc(x, flake.y, flake.radius, 0, Math.PI * 2)
        context.fill()
      }
      frame = window.requestAnimationFrame(draw)
    }

    function start() {
      if (frame || reducedMotion?.matches) return
      last = performance.now()
      frame = window.requestAnimationFrame(draw)
    }

    function stop() {
      window.cancelAnimationFrame(frame)
      frame = 0
      context.clearRect(0, 0, width, height)
    }

    function followMotionPreference() {
      if (reducedMotion.matches) stop()
      else start()
    }

    // Repaint in the right color when the theme toggles.
    const themeObserver = new MutationObserver(readColor)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    readColor()
    resize()
    start()
    window.addEventListener('resize', resize)
    reducedMotion?.addEventListener('change', followMotionPreference)

    return () => {
      stop()
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      reducedMotion?.removeEventListener('change', followMotionPreference)
    }
  }, [])

  return <canvas ref={canvasRef} className="snow" aria-hidden="true" />
}
