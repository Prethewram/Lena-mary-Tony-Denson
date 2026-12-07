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
const bg = (name) => ({ backgroundImage: `url(${import.meta.env.BASE_URL}bg/${name}.webp)` })

/** A piece of watercolor artwork cut from the design, positioned by CSS class. */
function Art({ name, className = '', style }) {
  return <img className={`art ${className}`} style={style} src={art(name)} alt="" aria-hidden="true" loading="lazy" decoding="async" />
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
    <div className="countdown at" style={at(44.4)}>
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
 * Page-by-page scrolling: one wheel flick, swipe or arrow key moves to the next
 * (or previous) section. A section taller than the screen is stepped through first.
 */
function useSectionPaging(active) {
  useEffect(() => {
    if (!active) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let locked = false
    let touchY = null

    const pages = () => [...document.querySelectorAll('main > section, main > footer')]
    const go = (dir) => {
      if (locked) return
      const els = pages()
      const y = scrollY
      // every page is one screen tall: find the page nearest the top and jump a whole page
      let i = 0
      els.forEach((el, k) => { if (Math.abs(el.offsetTop - y) < Math.abs(els[i].offsetTop - y)) i = k })
      const next = i + dir
      if (next < 0 || next >= els.length) return
      const target = els[next].offsetTop
      locked = true
      scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' })
      setTimeout(() => { locked = false }, reduce ? 150 : 850)
    }

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 4) return
      e.preventDefault()
      go(Math.sign(e.deltaY))
    }
    const onTouchStart = (e) => { touchY = e.touches[0].clientY }
    const onTouchMove = (e) => { if (touchY !== null) e.preventDefault() }
    const onTouchEnd = (e) => {
      if (touchY === null) return
      const dy = touchY - e.changedTouches[0].clientY
      touchY = null
      if (Math.abs(dy) > 40) go(Math.sign(dy))
    }
    const onKey = (e) => {
      const down = ['ArrowDown', 'PageDown', ' '].includes(e.key)
      const up = ['ArrowUp', 'PageUp'].includes(e.key)
      if (!down && !up) return
      e.preventDefault()
      go(down ? 1 : -1)
    }

    addEventListener('wheel', onWheel, { passive: false })
    addEventListener('touchstart', onTouchStart, { passive: true })
    addEventListener('touchmove', onTouchMove, { passive: false })
    addEventListener('touchend', onTouchEnd)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('wheel', onWheel)
      removeEventListener('touchstart', onTouchStart)
      removeEventListener('touchmove', onTouchMove)
      removeEventListener('touchend', onTouchEnd)
      removeEventListener('keydown', onKey)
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

/** Positions a block `t` design-units from the top of its page (1 unit = 1% of page height). */
const at = (t) => ({ '--t': t })

function DateBlock({ e, t, className = '' }) {
  return (
    <div className={`date-block at ${className}`} style={at(t)}>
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

function EventCard({ e, t }) {
  return (
    <Reveal className="event" stagger>
      <div className="event-box" style={at(t)}>
        <h3 className="script-title ev-title at" style={at(e.home ? 0.5 : 1.2)}>{e.title}</h3>
        <p className="subtitle ev-sub at" style={at(7.65)}>{e.subtitle}</p>
        <DateBlock e={e} t={13.4} className="ev-date" />
        <svg viewBox="0 0 48 48" className="venue-icon at" style={at(27.6)} aria-hidden="true">
          {e.home ? (
            <path d="M6 24 24 8l18 16M11 20v18a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3V20M18 30q6 5 12 0M33 13V8h4v9" />
          ) : (
            <path d="M24 3v9M20 7h8M10 26 24 15l14 11M13 24v17h22V24M7 41h34M20 41v-7a4 4 0 0 1 8 0v7M24 22v3" />
          )}
        </svg>
        <p className="place at" style={at(34.8)}>{e.place}</p>
        {!e.home && <a className="btn at" style={at(39.2)} href={e.map} target="_blank" rel="noreferrer">View Location</a>}
      </div>
    </Reveal>
  )
}

const SAVE_THE_DATE = EVENTS[1]

export default function App() {
  const [opened, setOpened] = useState(false)
  const [stage, setStage] = useState(0)
  const audioRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const toggleMute = () => {
    const a = audioRef.current
    if (!a) return
    a.muted = !a.muted
    if (!a.muted && a.paused) a.play().catch(() => {})
    setMuted(a.muted)
  }
  const openEnvelope = () => {
    if (stage) return
    audioRef.current?.play().catch(() => {})
    setStage(1)
    setTimeout(() => setStage(2), 900)
    setTimeout(() => setOpened(true), 2600)
  }
  useSectionObserver(opened)
  useSectionPaging(opened)

  return (
    <>
      <div className={`envelope-screen stage-${stage} ${opened ? 'gone' : ''}`}>
        <p className="inv-kicker">You Are Invited</p>
        <h1 className="inv-names">Lena &amp; Tony</h1>
        <button className="envelope" onClick={openEnvelope} aria-label="Open invitation">
          <div className="env-back" />
          <div className="env-card">
            <Art name="rings" className="env-rings" />
            <span className="env-card-names">Lena Mary<br />&amp;<br />Tony Denson</span>
            <span className="env-card-date">26 . 12 . 2026</span>
          </div>
          <div className="env-pocket" />
          <div className="env-flap" />
          <span className="seal">LT</span>
        </button>
        <p className="tap">Click To Open</p>
      </div>

      <audio ref={audioRef} src="/music/bgm.mp3" loop muted preload="auto" />
      {opened && (
        <button className={`music-btn ${muted ? 'off' : ''}`} onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>
          {muted ? (
            <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9l5 6M22 9l-5 6" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>
          )}
        </button>
      )}

      <main className={opened ? 'show' : ''}>
        {opened && <ScrollProgress />}

        {/* 1. Join us to celebrate */}
        <section className="page opening" style={bg('opening-plain')}>
          <Art name="couple" className="couple-img" />
          <div className="layer">
            <Art name="rings" className="rings-img at" style={at(17.7)} />
            <h2 className="script-title t-celebrate at" style={at(30)}>join us to celebrate</h2>
            <p className="quote at" style={at(38.2)}>“As The Year Draws To A Close, We Begin Our Life Together.”</p>
          </div>
        </section>

        {/* 2. Families & names */}
        <section className="page families" style={bg('families')}>
          <Reveal stagger className="layer">
            <h2 className="script-title t-joinus at" style={at(14.3)}>join us</h2>
            <h2 className="serif-title at" style={at(21.6)}>Engagement Ceremony</h2>
            <p className="parents at" style={at(28.9)}>Late Mr. Stanly Joseph &amp; Mrs. Lateesha Stanly</p>
            <p className="small at" style={at(31.9)}>
              Cordially Invites You And Family To Grace The Auspicious
              <br />Occasion Of The Betrothal Of Our Daughter
            </p>
            <h2 className="name at" style={at(40.3)}>lena mary</h2>
            <span className="name amp at" style={at(49.7)}>&amp;</span>
            <h2 className="name at" style={at(61.4)}>tony denson</h2>
            <p className="parents at" style={at(72.6)}>S/O. Mr. Denson M &amp; Mrs. Rose Beena PJ</p>
          </Reveal>
        </section>

        {/* 3. Save the date */}
        <section className="page save" style={bg('save-plain')}>
          <Art name="save-couple" className="couple-img save-couple" />
          <Reveal stagger className="layer">
            <h2 className="script-title t-save at" style={at(11.8)}>save the date</h2>
            <p className="subtitle at" style={at(18.8)}>Counting Down To The Big Day</p>
            <DateBlock e={SAVE_THE_DATE} t={25} className="save-date" />
            <Countdown />
          </Reveal>
        </section>

        {/* 4. Events */}
        <section className="page events" style={bg('events')}>
          {/* the designed card itself, shown whole; text kept below for screen readers */}
          <div className="events-card">
            <img className="events-img" src="/bg/events-full.webp" alt="" aria-hidden="true" decoding="async" />
            <a className="events-map" href={EVENTS[1].map} target="_blank" rel="noreferrer" aria-label="View location of St. Mary's Church, Pariyaram" />
          </div>
          <div className="sr-only">
            {EVENTS.map((e) => (
              <div key={e.key}>
                <h3>{e.title}</h3>
                <p>{e.subtitle}</p>
                <p>{e.weekday} {e.day} {e.month} {e.year}, {e.part}</p>
                <p>{e.place}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Monogram */}
        <footer className="page monogram-sec" style={bg('monogram')}>
          <Reveal variant="zoom" className="layer">
            <img className="monogram-img at" style={at(31.6)} src={art('monogram')} alt="LT monogram" />
            <p className="lead at" style={at(63.2)}>
              Please Join Us For The Celebration
              <br />Of Love, Friendship And Togetherness..
            </p>
          </Reveal>
        </footer>
      </main>
    </>
  )
}
