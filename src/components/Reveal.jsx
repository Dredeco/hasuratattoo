import { useEffect, useRef } from 'react'

export default function Reveal({ kind = 'text', delay = 0, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      node.classList.add('is-in')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        if (entry.boundingClientRect.height < 8) return
        node.classList.add('is-in')
        observer.disconnect()
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal reveal-${kind}${className ? ` ${className}` : ''}`}
      style={{ '--d': `${delay}ms` }}
    >
      {kind === 'text' ? <div className="reveal-mask">{children}</div> : children}
    </div>
  )
}
