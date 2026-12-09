import { useEffect, useRef } from 'react'
import Mark from './Mark.jsx'
import { studio } from '../data/studio.js'

export default function Header() {
  const headerRef = useRef(null)
  const drawerRef = useRef(null)
  const scrollerRef = useRef(null)
  const sheetRef = useRef(null)
  const openRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return undefined
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const drawer = drawerRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current
    const openBtn = openRef.current
    const closeBtn = closeRef.current
    if (!drawer || !scroller || !sheet || !openBtn || !closeBtn) return undefined

    closeBtn.setAttribute('autofocus', '')

    const setExpanded = (open) => {
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
      headerRef.current?.classList.toggle('is-open', open)
    }

    let seenOpen = false

    const onOpened = () => setExpanded(true)
    const onClosed = () => {
      if (!drawer.open) return
      seenOpen = false
      drawer.close()
      setExpanded(false)
    }

    const syncScroll = () => {
      const width = sheet.offsetWidth || 1
      const openAmount = 1 - scroller.scrollLeft / width
      drawer.style.setProperty('--drawer-backdrop', String(Math.min(1, Math.max(0, openAmount))))
      if (openAmount > 0.98) {
        seenOpen = true
        setExpanded(true)
      } else if (seenOpen && openAmount < 0.02) {
        onClosed()
      }
    }

    const closeDrawer = () => {
      const width = sheet.offsetWidth || 1
      scroller.scrollTo({ left: width, behavior: 'auto' })
      const finish = () => {
        if (drawer.open && scroller.scrollLeft > width - 2) onClosed()
      }
      scroller.addEventListener('scrollend', finish, { once: true })
      requestAnimationFrame(finish)
    }

    const openDrawer = async () => {
      if (!drawer.open) drawer.showModal()
      if (!CSS.supports('scroll-initial-target', 'nearest')) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' })
        await new Promise((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        })
      }
      scroller.scrollTo({ left: 0, behavior: 'auto' })
      syncScroll()
      closeBtn.focus({ preventScroll: true })
      setExpanded(true)
    }

    const visibleThreshold = 1 / window.innerWidth
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry) return
        if (entry.intersectionRatio < visibleThreshold && seenOpen) onClosed()
        if (entry.intersectionRatio === 1) onOpened()
      },
      { root: drawer, threshold: [visibleThreshold, 1] },
    )
    observer.observe(sheet)
    scroller.addEventListener('scroll', syncScroll, { passive: true })

    const onOpenClick = () => {
      openDrawer()
    }
    const onCloseClick = () => closeDrawer()
    const onDrawerClick = (event) => {
      if (!sheet.contains(event.target)) closeDrawer()
    }
    const onCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault()
        closeDrawer()
      }
    }
    const onNavigate = (event) => {
      if (event.target.closest('a')) closeDrawer()
    }

    openBtn.addEventListener('click', onOpenClick)
    closeBtn.addEventListener('click', onCloseClick)
    drawer.addEventListener('click', onDrawerClick)
    drawer.addEventListener('cancel', onCancel)
    sheet.addEventListener('click', onNavigate)

    return () => {
      observer.disconnect()
      scroller.removeEventListener('scroll', syncScroll)
      openBtn.removeEventListener('click', onOpenClick)
      closeBtn.removeEventListener('click', onCloseClick)
      drawer.removeEventListener('click', onDrawerClick)
      drawer.removeEventListener('cancel', onCancel)
      sheet.removeEventListener('click', onNavigate)
      if (drawer.open) drawer.close()
    }
  }, [])

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="header-bar">
        <a className="wordmark" href="#topo">
          <Mark />
          <span>{studio.name}</span>
        </a>

        <nav className="desk-nav" aria-label="Seções">
          {studio.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary header-cta" href="#projeto">
          Solicitar projeto
        </a>

        <button
          type="button"
          className="menu-button"
          ref={openRef}
          aria-expanded="false"
          aria-controls="menu-mobile"
        >
          <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
            <path d="M2 4.5h14M2 9h14M2 13.5h14" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Menu</span>
        </button>
      </div>

      <dialog className="drawer" id="menu-mobile" ref={drawerRef} aria-label="Menu">
        <div className="drawer-scroller" ref={scrollerRef}>
          <nav className="drawer-sheet" ref={sheetRef} aria-label="Seções">
            <button type="button" className="drawer-close" ref={closeRef} aria-label="Fechar menu">
              Fechar
            </button>
            {studio.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="btn btn-primary" href="#projeto">
              Solicitar projeto
            </a>
          </nav>
        </div>
      </dialog>
    </header>
  )
}
