import { Component, useEffect, useRef, useState } from 'react'
import FlexCarousel from './FlexCarousel.jsx'

const url = (p) => (p.startsWith('/') ? `${import.meta.env.BASE_URL}${p.slice(1)}` : p)

// True only when the browser can create a WebGL context (the fancy carousel needs it).
const canWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Plain scrolling photos, used whenever the WebGL carousel cannot run.
function PhotoStrip({ items }) {
  return (
    <div className="photo-strip">
      {items.map((img) => (
        <img key={img.src} src={url(img.src)} alt={img.alt} loading="lazy" decoding="async" draggable={false} />
      ))}
    </div>
  )
}

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <PhotoStrip items={this.props.items} /> : this.props.children
  }
}

// Browsers (phones especially) allow only a handful of WebGL contexts at once, and the Weekly
// page has one carousel per week. So each carousel is only mounted while it is near the screen,
// which keeps the number of live contexts small and stops the oldest ones from going blank.
function useNearScreen(margin = '700px') {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true)
      return undefined
    }
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin + ' 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return [ref, near]
}

// Shows the WebGL carousel when it can run; otherwise falls back to a plain photo strip.
export default function SafeCarousel({ items, ...rest }) {
  const [ref, near] = useNearScreen()
  const [gl] = useState(canWebGL)
  if (!gl) return <PhotoStrip items={items} />
  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      {near && (
        <Boundary items={items}>
          <FlexCarousel items={items} {...rest} />
        </Boundary>
      )}
    </div>
  )
}
