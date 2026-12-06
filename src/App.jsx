import { useEffect, useMemo, useRef, useState } from 'react'
import * as D from './data.js'

const ext = { target: '_blank', rel: 'noopener' }
const Chips = ({ items }) => <div className="chips">{items.map(t => <span className="chip" key={t}>{t}</span>)}</div>
const Section = ({ id, eyebrow, title, children }) => (
  <section className="s" id={id}><div className="wrap">
    <span className="eyebrow">{eyebrow}</span><h2 className="h rv">{title}</h2>{children}
  </div></section>)

const Palm = ({ style, flip }) => (
  <svg className="palm" style={style} viewBox="0 0 100 200" aria-hidden="true">
    <path d={flip ? 'M50 200c-4-50-2-100 2-140' : 'M50 200c4-50 2-100-2-140'} stroke="#8a5a34" strokeWidth="9" fill="none" strokeLinecap="round" />
    <g fill="#1c9a63" stroke="#12304a" strokeWidth="2.5">
      <path d="M50 62C22 40 6 52 2 70c18-10 30-8 48-8z" /><path d="M50 62C78 38 94 52 98 70c-18-10-30-8-48-8z" />
      <path d="M50 60C42 30 58 14 72 12c-8 14-12 28-22 48z" /><path d="M50 60C60 34 38 18 26 20c10 12 14 24 24 40z" />
    </g></svg>)

export default function App() {
  const [open, setOpen] = useState(false)
  const [cur, setCur] = useState('')
  const [stops, setStops] = useState([])
  const car = useRef(null), sun = useRef(null)
  const clouds = useMemo(() => Array.from({ length: 15 }, () => ({
    top: (3 + Math.random() * 58) + '%', animationDuration: (55 + Math.random() * 90) + 's',
    animationDelay: '-' + (Math.random() * 140) + 's', zoom: .5 + Math.random() * .9, opacity: .5 + Math.random() * .4 })), [])

  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 })
    document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el) })
    const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight)
    const layout = () => setStops(D.nav.map(([id]) => Math.min(1, document.getElementById(id).offsetTop / maxScroll())))
    let last = ''
    const update = () => {
      const p = Math.min(1, scrollY / maxScroll())
      if (car.current) car.current.style.left = `calc(${p * 100}% - ${p * 64}px)`
      if (!rm) {
        document.querySelectorAll('.wh').forEach(w => { w.style.transform = `rotate(${scrollY * .9}deg)` })
        if (sun.current && scrollY < innerHeight) sun.current.style.transform = `translateY(${scrollY * .3}px)`
      }
      let c = ''
      D.nav.forEach(([id]) => { if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .45) c = id })
      if (c !== last) { last = c; setCur(c) }
    }
    const onResize = () => { layout(); update() }
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', onResize); addEventListener('load', onResize)
    onResize()
    return () => { io.disconnect(); removeEventListener('scroll', update); removeEventListener('resize', onResize); removeEventListener('load', onResize) }
  }, [])

  return (<>
    <div className="sky" aria-hidden="true">
      {clouds.map((s, i) => <div className="cloud" style={s} key={i} />)}
      <div className="bird" style={{ top: '18%', animationDuration: '30s' }}>⌒v⌒</div>
      <div className="bird" style={{ top: '33%', animationDuration: '42s', animationDelay: '-15s' }}>⌒v⌒</div>
    </div>

    <nav aria-label="Main"><div className="wrap">
      <a className="logo" href="#hero">A·PALLAVI</a>
      <button id="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>MENU</button>
      <ul id="menu" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {D.nav.map(([id, l]) => <li key={id}><a href={'#' + id} className={cur === id ? 'on' : ''}>{l}</a></li>)}
      </ul></div></nav>

    <header id="hero">
      <div className="sun" ref={sun} />
      <div className="plane" aria-hidden="true">
        <svg width="64" height="30" viewBox="0 0 64 30"><path d="M2 15l10-3h28l16-10 4 2-8 10 8 10-4 2-16-10H12z" fill="#fff" stroke="#12304a" strokeWidth="2.5" strokeLinejoin="round" /></svg>
        <div className="ban" style={{ position: 'relative', marginLeft: -4 }}>OPEN TO INTERNSHIPS</div></div>
      <svg className="skyline" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#d9cdfb" d="M0 300V170h60v-50h50v70h40V100h50v100h40v-70h60v90h40V90h50v120h40v-60h50v-60h40v130h50V120h50v80h50V80h40v130h40v-70h50v90h40V140h50v70h40V110h40v100h50V300z" />
        <path fill="#a78fe6" d="M0 300V220h70v-40h40v60h50V170h50v80h40v-50h50v60h50V150h40v100h50v-60h60v60h40V160h50v90h50v-40h50V140h40v110h50v-70h50v80h50V300z" />
      </svg>
      <Palm style={{ left: '2%' }} />
      <Palm style={{ right: '3%', animationDelay: '-2s' }} flip />
      <div className="wrap"><div className="hero-in">
        <span className="kick">★ Welcome to Vice City · Visakhapatnam</span>
        <h1>Akasapu<br />Pallavi</h1>
        <p className="role">Full Stack Developer | AI &amp; ML Enthusiast</p>
        <p className="tag">Building intelligent solutions, one mission at a time. Scroll to drive through my world.</p>
        <a className="btn" href="#missions">Start missions</a><a className="btn o" href="#contact">Contact HQ</a>
      </div></div>
    </header>

    <main>
      <Section id="profile" eyebrow="Player profile" title="Meet the player">
        <div className="two">
          <div className="card rv"><h3>About</h3>
            <p>I'm a Computer Science student who loves building full stack web apps and exploring AI and machine learning. I learn by making things, and I'm looking for internships where I can keep levelling up on real projects.</p>
            <p style={{ color: 'var(--mut)', marginBottom: 0 }}>Open to: software development, full stack and AI/ML internships.</p></div>
          <div className="card rv"><h3>Stats</h3>{D.education.map(([k, v]) => <div className="row" key={k}><span>{k}</span><b>{v}</b></div>)}</div>
        </div></Section>

      <Section id="skills" eyebrow="Skill arsenal" title="Choose your weapons">
        <div className="grid">{D.skills.map(([t, items]) => <div className="card rv" key={t}><h3>{t}</h3><Chips items={items} /></div>)}</div></Section>

      <Section id="missions" eyebrow="Completed missions" title="Mission select">
        <div className="grid">{D.projects.map((p, i) => <article className="card mis rv" key={p.title}>
          <div className="mn">0{i + 1}</div><h3>{p.title}</h3><span className="pass">{p.status === 'Completed' ? 'Mission passed' : 'Hackathon submitted'}</span>
          <p>{p.desc}</p><Chips items={p.tech} />
          {p.links.map(([l, u]) => <a className="link" href={u} key={u} {...ext}>{l.replace('View live project', 'Play live')} →</a>)}</article>)}</div></Section>

      <Section id="achievements" eyebrow="Achievements unlocked" title="Trophies & certs">
        <div className="grid">{D.achievements.map(([i, s, t, x]) => <div className="card ach rv" key={t}><div className="ico">{i}</div><div><small>{s}</small><b>{t}</b>{x && <span>{x}</span>}</div></div>)}</div></Section>

      <Section id="experience" eyebrow="Experience" title="Side jobs">
        <div className="grid">{D.experience.map(([d, r, c, t]) => <div className="card xp rv" key={r + c}><small>{d}</small><h3>{r}</h3><p><b>{c}</b></p><p style={{ color: 'var(--mut)' }}>{t}</p></div>)}</div></Section>

      <Section id="journey" eyebrow="Career mode" title="The journey">
        <div className="tl">{D.journey.map(([d, t, s]) => <div className="rv" key={t}><small>{d}</small><h3>{t}</h3><p>{s}</p></div>)}</div></Section>

      <Section id="contact" eyebrow="Contact HQ" title="Call the crew">
        <div className="ct rv">{D.contacts.map(([l, v, u]) => <a href={u} key={l} {...(u.startsWith('http') ? ext : {})}><small>{l}</small><b>{v}</b></a>)}</div></Section>
    </main>
    <footer>© 2026 Akasapu Pallavi · Original fan-inspired design, not affiliated with Rockstar Games.</footer>

    <div id="road" aria-label="Page progress">
      <div className="stops">{D.nav.map(([id, l], i) => <a key={id} href={'#' + id} className={'stop' + (cur === id ? ' on' : '')} style={{ left: ((stops[i] || 0) * 100) + '%' }}>{l}</a>)}</div>
      <svg id="car" ref={car} viewBox="0 0 64 34" aria-hidden="true">
        <path d="M3 22l4-8 10-3 8-7h16l8 7 10 2 4 9z" fill="#ff6b5e" stroke="#12304a" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M26 8h13l6 6H20z" fill="#c4ecff" stroke="#12304a" strokeWidth="2" />
        <g className="wh" style={{ transformOrigin: '17px 26px' }}><circle cx="17" cy="26" r="6" fill="#12304a" /><rect x="16" y="21" width="2" height="10" fill="#fff" /></g>
        <g className="wh" style={{ transformOrigin: '49px 26px' }}><circle cx="49" cy="26" r="6" fill="#12304a" /><rect x="48" y="21" width="2" height="10" fill="#fff" /></g>
        <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M-16 12h12M-20 19h16M-14 26h10" /></g>
      </svg></div>
  </>)
}
