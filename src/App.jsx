import { useEffect, useRef, useState } from 'react'
import { FloralCorner, Garland, Rings, Couple, GoldDust, Wash } from './Decor.jsx'

const EVENTS = [
  {
    key: 'madhuramveppu',
    title: 'Madhuramveppu',
    subtitle: 'The sweet-sharing ceremony',
    date: new Date('2026-12-25T17:00:00+05:30'),
    day: '25',
    month: 'December',
    year: '2026',
    weekday: 'Friday',
    home: true,
    venueLabel: "At the bride's residence",
    place: 'Lena Nivas',
    address: "St. Mary's ITC, Pariyaram",
    time: '',
    map: "https://www.google.com/maps/search/?api=1&query=St+Mary's+ITC+Pariyaram+Kannur",
  },
  {
    key: 'betrothal',
    title: 'Betrothal',
    subtitle: 'Engagement ceremony',
    date: new Date('2026-12-26T11:30:00+05:30'),
    day: '26',
    month: 'December',
    year: '2026',
    weekday: 'Saturday',
    place: "St Mary's Church",
    address: 'Pariyaram',
    time: '11:30 AM',
    reception: "St. Mary's Church Hall, Pariyaram",
    map: "https://www.google.com/maps/search/?api=1&query=St+Mary's+Church+Pariyaram+Kannur",
  },
]

function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 240 30" aria-hidden="true">
      <path d="M10 15 C40 0 70 30 100 15 M140 15 C170 0 200 30 230 15" />
      <circle cx="20" cy="15" r="5" /><circle cx="220" cy="15" r="5" />
      <path d="M110 15 Q120 2 130 15 Q120 28 110 15Z" />
    </svg>
  )
}

function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 12,
    dur: 9 + Math.random() * 8,
    size: 8 + Math.random() * 10,
    i,
  }))
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.i}
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, width: p.size, height: p.size }}
        />
      ))}
    </div>
  )
}

function useCountdown(target) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  }
}

function Countdown() {
  const t = useCountdown(EVENTS[1].date.getTime())
  return (
    <div className="countdown">
      {Object.entries(t).map(([k, v]) => (
        <div key={k} className="cd-box">
          <span className="cd-num">{String(v).padStart(2, '0')}</span>
          <span className="cd-label">{k}</span>
        </div>
      ))}
    </div>
  )
}

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true)
        obs.disconnect()
      }
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

/** Fades/slides children in when scrolled into view. variant: up | zoom | left | right | blur. */
function Reveal({ children, className = '', variant = 'up', stagger = false }) {
  const [ref, show] = useInView()
  return (
    <div ref={ref} className={`reveal r-${variant} ${stagger ? 'stagger' : ''} ${show ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

/**
 * Scroll-linked typing: letters appear as the heading moves up the screen and
 * disappear again when scrolling back up.
 */
function Typewriter({ text, as: Tag = 'h2', className = '' }) {
  const ref = useRef(null)
  const typedRef = useRef(null)
  const ghostRef = useRef(null)
  const caretRef = useRef(null)
  useEffect(() => {
    let last = -1
    // Writes straight to the DOM so typing keeps pace with the scroll.
    const update = () => {
      const el = ref.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      // starts typing when the heading enters at the bottom, done by 45% from the top
      const start = innerHeight * 0.95
      const end = innerHeight * 0.45
      const p = Math.min(1, Math.max(0, (start - top) / (start - end)))
      const n = Math.round(p * text.length)
      if (n === last) return
      last = n
      typedRef.current.textContent = text.slice(0, n)
      ghostRef.current.textContent = text.slice(n)
      caretRef.current.classList.toggle('done', n >= text.length)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [text])
  return (
    <Tag ref={ref} className={`typewriter ${className}`} aria-label={text}>
      <span ref={typedRef} aria-hidden="true" />
      <span ref={caretRef} className="caret" aria-hidden="true" />
      <span ref={ghostRef} className="tw-ghost" aria-hidden="true">{text}</span>
    </Tag>
  )
}

/** Thin progress bar at the top that fills as you scroll. */
function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      setP(h > 0 ? scrollY / h : 0)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <div className="progress" aria-hidden="true">
      <div className="progress-bar" style={{ transform: `scaleX(${p})` }} />
      <span className="progress-heart" style={{ left: `${p * 100}%` }}>♥</span>
    </div>
  )
}

/**
 * Scroll-linked typing for every piece of text in <main>: each text run types out
 * as it moves up the screen and erases when scrolling back.
 * Skips SVG, the live countdown and the headings that use <Typewriter>.
 */
function useScrollTyping(active) {
  useEffect(() => {
    if (!active) return
    const root = document.querySelector('main')
    const skip = '.hero, svg, .countdown, .typewriter, .progress, .scroll-hint, .mono-amp'
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.nodeValue.trim() && !n.parentElement.closest(skip) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    })
    const items = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) items.push({ node: n, full: n.nodeValue })
    items.forEach((it) => {
      it.ghost = document.createElement('span')
      it.ghost.className = 'tw-ghost'
      it.ghost.setAttribute('aria-hidden', 'true')
      it.node.after(it.ghost)
      it.last = -1
    })
    const update = () => {
      const start = innerHeight * 0.95
      const end = innerHeight * 0.5
      // how much further the page can still scroll; text near the very bottom
      // must finish typing by the time the page is scrolled all the way down
      const remaining = Math.max(0, document.documentElement.scrollHeight - innerHeight - scrollY)
      for (const it of items) {
        const top = it.node.parentElement.getBoundingClientRect().top
        const e = Math.max(end, top - remaining - 1)
        const s = Math.max(start, e + 80)
        const p = Math.min(1, Math.max(0, (s - top) / (s - e)))
        const n = Math.round(p * it.full.length)
        if (n === it.last) continue
        it.last = n
        it.node.nodeValue = it.full.slice(0, n)
        it.ghost.textContent = it.full.slice(n)
      }
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      items.forEach((it) => {
        it.node.nodeValue = it.full
        it.ghost.remove()
      })
    }
  }, [active])
}

/** Marks each <section>/<footer> with .in-view when it enters the viewport (used for floral bloom). */
function useSectionObserver(active) {
  useEffect(() => {
    if (!active) return
    const els = document.querySelectorAll('main section, main footer')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')),
      { threshold: 0.12 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [active])
}

function EventCard({ e }) {
  return (
    <Reveal className="event-card" variant={e.key === 'betrothal' ? 'right' : 'left'} stagger>
      <h3 className="event-title">{e.title}</h3>
      <p className="event-sub">{e.subtitle}</p>
      <Flourish />
      <div className="event-date">
        <div className="ed-side">
          <span>{e.year}</span>
          <span>{e.month}</span>
          <span>{e.weekday}</span>
        </div>
        <span className="ed-day">{e.day}</span>
      </div>
      <div className="event-place">
        <svg viewBox="0 0 40 40" className="church" aria-hidden="true">
          {e.home ? (
            <path d="M4 20 20 6l16 14M9 16v20h22V16M16 36v-10h8v10M27 10V5h4v8" />
          ) : (
            <path d="M20 2v8M16 6h8M6 20 20 10l14 10M10 18v18h20V18M17 36v-8a3 3 0 0 1 6 0v8" />
          )}
        </svg>
        {e.venueLabel && <em className="venue-label">{e.venueLabel}</em>}
        <strong>{e.place}</strong>
        <span>{e.address}</span>
        {e.time && <span className="time">{e.time}</span>}
      </div>
      {e.reception && (
        <p className="reception">
          <em>Reception:</em> {e.reception}
        </p>
      )}
      <a className="btn" href={e.map} target="_blank" rel="noreferrer">View on Map</a>
    </Reveal>
  )
}

export default function App() {
  const [opened, setOpened] = useState(false)
  useSectionObserver(opened)
  useScrollTyping(opened)

  return (
    <>
      <div className={`envelope-screen ${opened ? 'gone' : ''}`}>
        <button className="envelope" onClick={() => setOpened(true)} aria-label="Open invitation">
          <div className="env-flap" />
          <div className="env-body">
            <span className="seal">L&amp;T</span>
          </div>
        </button>
        <p className="tap">Tap to open the invitation</p>
      </div>

      <main className={opened ? 'show' : ''}>
        {opened && <ScrollProgress />}
        <Petals />

        <section className="hero">
          <GoldDust />
          <FloralCorner className="tl" />
          <FloralCorner className="br" set="c" />
          <FloralCorner className="bl small" set="b" />
          <Wash />
          <FloralCorner className="tr small" set="b" />
          <p className="join script">Join us to celebrate</p>
          <p className="verse">
            "I hold you in my heart, for we have shared together God's blessings."
            <span>Philippians 1:7</span>
          </p>
          <p className="small-caps">Together with their families</p>
          <h1 className="names">
            <span>Lena Mary</span>
            <span className="amp">&amp;</span>
            <span>Tony Denson</span>
          </h1>
          <Flourish />
          <p className="dates">25 &amp; 26 · December · 2026</p>
          <Couple />
          <div className="scroll-hint">↓</div>
        </section>

        <section className="families">
          <Garland />
          <FloralCorner className="bl small" set="c" />
          <FloralCorner className="br small" set="b" />
          <Reveal stagger>
            <Rings />
            <Typewriter text="Betrothal Invitation" className="eng-title script" />
            <p>
              Late <strong>Mr. Stanly Joseph</strong> &amp; <strong>Mrs. Lateesha Stanly</strong>
              <br />Lena Nivas, St. Mary's ITC, Pariyaram
            </p>
            <p className="invite-text">
              cordially invite you and your family to grace the auspicious occasion of the{' '}
              <strong>Betrothal</strong> of their daughter
            </p>
            <h2 className="script">Lena Mary</h2>
            <span className="script amp-sm">with</span>
            <h2 className="script">Tony Denson</h2>
            <p>
              S/o. <strong>Mr. Denson M</strong> &amp; <strong>Mrs. Rose Beena PJ</strong>
              <br />"Bethel" Panoneri West, Chala, Kannur
            </p>
          </Reveal>
        </section>

        <section className="countdown-sec">
          <Typewriter text="Counting down to the big day" className="section-title" />
          <Reveal variant="zoom">
            <Countdown />
          </Reveal>
        </section>

        <section className="events">
          <FloralCorner className="tr small" set="b" />
          <FloralCorner className="bl small" set="c" />
          <Wash />
          <Typewriter text="By the grace of God, will be blessed on" className="section-title" />
          <div className="event-grid">
            {EVENTS.map((e) => <EventCard key={e.key} e={e} />)}
          </div>
        </section>

        <footer>
          <FloralCorner className="tl small" />
          <FloralCorner className="tr small" set="c" />
          <Wash />
          <Reveal variant="blur" stagger className="footer-inner">
          <Couple />
          <div className="monogram">
            <span className="mono-amp">&amp;</span>
            <span className="script">Lena</span>
            <span className="script">Tony</span>
          </div>
          <Flourish />
          <p className="celebrate">
            Please join us for the celebration
            <br />of Love, Friendship and Togetherness..
          </p>
          <Flourish />
          <p className="blessings-label">With Love &amp; Blessings from</p>
          <p className="blessings">Ethan John &amp; Edwin John</p>
          <svg className="butterfly" viewBox="0 0 60 50" aria-hidden="true">
            <path d="M30 25 C 20 0, 0 2, 6 20 C 8 28, 22 28, 30 25Z M30 25 C 40 0, 60 2, 54 20 C 52 28, 38 28, 30 25Z M30 25 C 22 30, 8 40, 16 46 C 22 50, 28 38, 30 25Z M30 25 C 38 30, 52 40, 44 46 C 38 50, 32 38, 30 25Z" />
          </svg>
          </Reveal>
        </footer>
      </main>
    </>
  )
}
