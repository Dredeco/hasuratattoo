import { useEffect, useRef } from 'react'

const nativeReveal =
  typeof CSS !== 'undefined' &&
  CSS.supports('(animation-timeline: view()) and (animation-range: entry)')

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
    if (nativeReveal) return undefined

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
      style={nativeReveal ? undefined : { '--d': `${delay}ms` }}
    >
      {children}
    </div>
  )
}
