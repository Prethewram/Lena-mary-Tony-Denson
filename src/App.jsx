import { useEffect, useRef, useState } from 'react'

const EVENTS = [
  {
    key: 'madhuramveppu',
    title: 'madhuramveppu',
    subtitle: 'The Sweet-Sharing Ceremony',
    date: new Date('2026-12-25T19:00:00+05:30'),
    day: '25',
    month: 'December',
    year: '2026',
    weekday: 'Friday',
    part: 'Night',
    home: true,
    place: "Lena Nivas, St. Mary's ITC, Pariyaram",
    map: "https://www.google.com/maps/search/?api=1&query=St+Mary's+ITC+Pariyaram+Kannur",
  },
  {
    key: 'betrothal',
    title: 'betrothal',
    subtitle: 'Engagement Ceremony',
    date: new Date('2026-12-26T11:30:00+05:30'),
    day: '26',
    month: 'December',
    year: '2026',
    weekday: 'Saturday',
    part: 'Morning',
    place: "St. Mary's Church, Pariyaram",
    time: '11:30 AM',
    reception: "Reception: St. Mary's Church Hall, Pariyaram",
    map: "https://www.google.com/maps/search/?api=1&query=St+Mary's+Church+Pariyaram+Kannur",
  },
]

const art = (name) => `${import.meta.env.BASE_URL}art/${name}.webp`

/** A piece of watercolor artwork cut from the design, positioned by CSS class. */
function Art({ name, className = '' }) {
  return <img className={`art ${className}`} src={art(name)} alt="" aria-hidden="true" loading="lazy" decoding="async" />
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

const LABELS = { days: 'Day', hours: 'Hours', minutes: 'Minutes', seconds: 'Second' }

function Countdown() {
  const t = useCountdown(EVENTS[1].date.getTime())
  return (
    <div className="countdown">
      {Object.entries(t).map(([k, v]) => (
        <div key={k} className="cd-box">
          <span className="cd-num">{String(v).padStart(2, '0')}</span>
          <span className="cd-label">{LABELS[k]}</span>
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
    const skip = '.opening, svg, .countdown, .typewriter, .progress, .scroll-hint, .db-main, .db-side, .btn'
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

function DateBlock({ e }) {
  return (
    <div className="date-block">
      <div className="db-side">
        <span>{e.year}</span>
        <span>{e.month}</span>
        <span>{e.weekday}</span>
      </div>
      <div className="db-main">
        <span className="db-day">{e.day}</span>
        <span>{e.part}</span>
      </div>
    </div>
  )
}

function EventCard({ e }) {
  return (
    <Reveal className="event" stagger>
      <h3 className="script-title">{e.title}</h3>
      <p className="subtitle">{e.subtitle}</p>
      <DateBlock e={e} />
      <svg viewBox="0 0 48 48" className="venue-icon" aria-hidden="true">
        {e.home ? (
          <path d="M6 24 24 8l18 16M11 20v18a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3V20M18 30q6 5 12 0M33 13V8h4v9" />
        ) : (
          <path d="M24 3v9M20 7h8M10 26 24 15l14 11M13 24v17h22V24M7 41h34M20 41v-7a4 4 0 0 1 8 0v7M24 22v3" />
        )}
      </svg>
      <p className="place">{e.place}</p>
      {e.time && <p className="place time">{e.time}</p>}
      {e.reception && <p className="place reception">{e.reception}</p>}
      <a className="btn" href={e.map} target="_blank" rel="noreferrer">View Location</a>
    </Reveal>
  )
}

const SAVE_THE_DATE = EVENTS[1]

export default function App() {
  const [opened, setOpened] = useState(false)
  useSectionObserver(opened)
  useScrollTyping(opened)

  return (
    <>
      <div className={`envelope-screen ${opened ? 'gone' : ''}`}>
        <Art name="tl-pink" className="env-tl" />
        <Art name="br-pink" className="env-br" />
        <button className="envelope" onClick={() => setOpened(true)} aria-label="Open invitation">
          <div className="env-flap" />
          <div className="env-body" />
          <span className="seal">LT</span>
        </button>
        <p className="tap">Tap to open the invitation</p>
      </div>

      <main className={opened ? 'show' : ''}>
        {opened && <ScrollProgress />}
        <Petals />

        {/* 1. Celebrate (opening screen) */}
        <section className="opening">
          <Art name="tr-red" className="tr wide" />
          <div className="content">
            <Reveal variant="zoom">
              <Art name="rings" className="rings-img" />
            </Reveal>
            <h2 className="script-title">join us to celebrate</h2>
            <p className="quote">“As The Year Draws To A Close, We Begin Our Life Together.”</p>
          </div>
          <Reveal variant="up" className="couple-wrap">
            <Art name="couple-back" className="couple-img back" />
          </Reveal>
          <div className="scroll-hint">↓</div>
        </section>

        {/* 2. Families & names */}
        <section className="families">
          <Art name="tl-pink" className="tl wide" />
          <Art name="left-leaves" className="left-mid" />
          <Art name="br-pink" className="br" />
          <Reveal stagger className="content">
            <p className="verse">
              "I hold you in my heart, for we have shared together God's blessings."
              <span>Philippians 1:7</span>
            </p>
            <Typewriter text="join us" className="script-title" />
            <h2 className="serif-title">Engagement Ceremony</h2>
            <p className="parents">Late Mr. Stanly Joseph &amp; Mrs. Lateesha Stanly</p>
            <p className="small">Lena Nivas, St. Mary's ITC, Pariyaram</p>
            <p className="small">
              Cordially Invites You And Family To Grace The Auspicious
              <br />Occasion Of The Betrothal Of Our Daughter
            </p>
            <h2 className="name">lena mary</h2>
            <span className="name amp">&amp;</span>
            <h2 className="name">tony denson</h2>
            <p className="parents">S/O. Mr. Denson M &amp; Mrs. Rose Beena PJ</p>
            <p className="small">"Bethel" Panoneri West, Chala, Kannur</p>
          </Reveal>
        </section>

        {/* 3. Save the date */}
        <section className="save">
          <Art name="tl-ivory" className="tl" />
          <div className="content">
            <Typewriter text="save the date" className="script-title" />
            <p className="subtitle">Counting Down To The Big Day</p>
            <Reveal variant="zoom">
              <DateBlock e={SAVE_THE_DATE} />
            </Reveal>
            <Reveal variant="zoom">
              <Countdown />
            </Reveal>
          </div>
          <Reveal variant="up" className="couple-wrap">
            <Art name="couple-embrace" className="couple-img" />
          </Reveal>
        </section>

        {/* 4. Events */}
        <section className="events">
          <Art name="tl-berries" className="tl" />
          <Art name="tr-roses" className="tr" />
          <Art name="sprig" className="left-mid" />
          <Art name="bottom-garden" className="bottom" />
          <div className="content">
            {EVENTS.map((e) => <EventCard key={e.key} e={e} />)}
          </div>
        </section>

        {/* 5. Monogram & blessings */}
        <footer className="monogram-sec">
          <Art name="tl-berries" className="tl" />
          <Art name="tr-roses" className="tr" />
          <Art name="bottom-garden" className="bottom" />
          <img className="monogram-img" src={art('monogram')} alt="LT monogram" />
          <p className="lead">
            Please Join Us For The Celebration
            <br />Of Love, Friendship And Togetherness..
          </p>
          <div className="blessings-box">
            <p className="small">With Love &amp; Blessings From</p>
            <p className="blessings">Ethan John &amp; Edwin John</p>
          </div>
        </footer>
      </main>
    </>
  )
}
