// Hand-built SVG decorations: watercolor-style florals, rings, couple illustration.
import { useId } from 'react'

const PALETTES = {
  blush: { light: '#ffd9e2', mid: '#f59bb4', deep: '#d6487a', core: '#9e1f50' },
  peach: { light: '#ffe6cc', mid: '#ffb27a', deep: '#f07a3e', core: '#b8471a' },
  rose: { light: '#ffc9d2', mid: '#ef6f8c', deep: '#c42d5a', core: '#7d0f35' },
  lilac: { light: '#eadbff', mid: '#b99af0', deep: '#8a5fd6', core: '#55309c' },
  ivory: { light: '#fffaf0', mid: '#f6dfc0', deep: '#dcb27e', core: '#9b6a37' },
}

/** Layered rose with radial-gradient petals. */
function Rose({ x, y, r = 30, p = 'blush', uid }) {
  const g = `${uid}-${p}`
  const outer = [0, 51, 103, 154, 206, 257, 309]
  return (
    <g transform={`translate(${x} ${y})`}>
      {outer.map((a) => (
        <path key={a} transform={`rotate(${a})`} fill={`url(#${g}-o)`} stroke={PALETTES[p].deep} strokeOpacity=".35" strokeWidth=".8"
          d={`M0 0 C ${-r * 0.75} ${-r * 0.2}, ${-r * 0.7} ${-r * 1.05}, 0 ${-r} C ${r * 0.7} ${-r * 1.05}, ${r * 0.75} ${-r * 0.2}, 0 0Z`} />
      ))}
      {outer.map((a) => (
        <path key={'m' + a} transform={`rotate(${a + 25})`} fill={`url(#${g}-m)`} opacity=".95"
          d={`M0 0 C ${-r * 0.5} ${-r * 0.15}, ${-r * 0.45} ${-r * 0.7}, 0 ${-r * 0.66} C ${r * 0.45} ${-r * 0.7}, ${r * 0.5} ${-r * 0.15}, 0 0Z`} />
      ))}
      <circle r={r * 0.3} fill={PALETTES[p].deep} />
      <path d={`M${-r * 0.2} ${r * 0.02} q${r * 0.2} ${-r * 0.3} ${r * 0.38} 0 q${-r * 0.1} ${r * 0.18} ${-r * 0.3} ${r * 0.08}`} fill="none" stroke={PALETTES[p].core} strokeWidth="1.6" />
      <path d={`M${-r * 0.1} ${-r * 0.05} q${r * 0.12} ${-r * 0.12} ${r * 0.2} 0`} fill="none" stroke={PALETTES[p].core} strokeWidth="1.2" />
    </g>
  )
}

function RoseDefs({ uid }) {
  return (
    <defs>
      {Object.entries(PALETTES).map(([k, c]) => (
        <g key={k}>
          <radialGradient id={`${uid}-${k}-o`} cx=".5" cy=".9" r=".9">
            <stop offset="0" stopColor={c.mid} />
            <stop offset="1" stopColor={c.light} />
          </radialGradient>
          <radialGradient id={`${uid}-${k}-m`} cx=".5" cy="1" r="1">
            <stop offset="0" stopColor={c.deep} />
            <stop offset="1" stopColor={c.mid} />
          </radialGradient>
        </g>
      ))}
      <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7fc28a" />
        <stop offset="1" stopColor="#2f7d4f" />
      </linearGradient>
      <linearGradient id={`${uid}-leaf2`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b9e0a8" />
        <stop offset="1" stopColor="#5a9e5e" />
      </linearGradient>
    </defs>
  )
}

function Leaf({ x, y, rot = 0, s = 1, uid, alt }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 15 -24, 48 -22, 64 0 C 48 22, 15 24, 0 0Z" fill={`url(#${uid}-${alt ? 'leaf2' : 'leaf'})`} />
      <path d="M2 0 Q 32 -3 62 0" stroke="#24603c" strokeOpacity=".6" strokeWidth="1.2" fill="none" />
      <path d="M20 -1 l8 -8 M34 -1 l8 -8 M20 1 l8 8 M34 1 l8 8" stroke="#24603c" strokeOpacity=".35" strokeWidth=".8" />
    </g>
  )
}

/** Eucalyptus-style sprig: stem with round leaves. */
function Sprig({ x, y, rot = 0, s = 1, uid }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 Q 40 -10 90 0" stroke="#4f7d5c" strokeWidth="1.5" fill="none" />
      {[12, 30, 48, 66, 84].map((d, i) => (
        <ellipse key={d} cx={d} cy={i % 2 ? 9 : -9} rx="8" ry="6.5" fill={`url(#${uid}-leaf2)`} opacity=".9" />
      ))}
    </g>
  )
}

/** Gold line-art leaves, like the foil outlines in printed invitations. */
function GoldLine({ x, y, rot = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke="#c99a45" strokeWidth="1.3">
      <path d="M0 0 Q 50 -20 110 -10" />
      <path d="M25 -8 C 30 -30, 50 -34, 55 -24 C 50 -14, 35 -10, 25 -8Z" />
      <path d="M55 -14 C 65 -36, 85 -38, 88 -28 C 82 -18, 66 -14, 55 -14Z" />
      <path d="M40 -10 C 48 8, 66 10, 70 0 C 62 -8, 50 -10, 40 -10Z" />
      <path d="M78 -12 C 88 6, 104 6, 106 -4 C 98 -12, 88 -13, 78 -12Z" />
    </g>
  )
}

function Blossom({ x, y, s = 1, c = '#ff8fb1' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cy="-9" rx="5.5" ry="9" fill={c} stroke="#fff" strokeWidth=".8" transform={`rotate(${a})`} />
      ))}
      <circle r="3.2" fill="#ffd45e" />
    </g>
  )
}

function Berries({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L -10 -20 M0 0 L 6 -24 M0 0 L 16 -14" stroke="#6b4a3a" strokeWidth="1" />
      <circle cx="-10" cy="-20" r="3.5" fill="#c42d5a" />
      <circle cx="6" cy="-24" r="3.5" fill="#8a5fd6" />
      <circle cx="16" cy="-14" r="3.5" fill="#c42d5a" />
    </g>
  )
}

const CORNER_SETS = {
  a: ['rose', 'blush', 'peach'],
  b: ['lilac', 'blush', 'ivory'],
  c: ['peach', 'rose', 'lilac'],
}

export function FloralCorner({ className = '', set = 'a' }) {
  const uid = useId().replace(/:/g, '')
  const [p1, p2, p3] = CORNER_SETS[set]
  return (
    <svg className={`floral ${className}`} viewBox="0 0 280 280" aria-hidden="true">
      <RoseDefs uid={uid} />
      <g className="sway">
        <GoldLine x={110} y={190} rot={20} s={1.1} />
        <GoldLine x={170} y={40} rot={-15} />
        <Sprig x={10} y={150} rot={60} s={1.2} uid={uid} />
        <Sprig x={130} y={20} rot={10} s={1.1} uid={uid} />
        <Leaf x={20} y={120} rot={-20} s={1.3} uid={uid} />
        <Leaf x={80} y={175} rot={40} s={1.2} uid={uid} alt />
        <Leaf x={115} y={15} rot={70} s={1.2} uid={uid} />
        <Leaf x={150} y={95} rot={10} s={1.3} uid={uid} alt />
        <Leaf x={175} y={150} rot={50} s={1} uid={uid} />
        <Leaf x={55} y={205} rot={85} s={0.9} uid={uid} />
        <Rose x={70} y={70} r={52} p={p1} uid={uid} />
        <Rose x={155} y={62} r={32} p={p2} uid={uid} />
        <Rose x={62} y={155} r={34} p={p3} uid={uid} />
        <Rose x={130} y={130} r={20} p={p2} uid={uid} />
        <Blossom x={200} y={110} />
        <Blossom x={110} y={205} s={0.8} c="#c9a6ff" />
        <Blossom x={22} y={215} s={0.7} c="#ffb27a" />
        <Berries x={210} y={170} />
        <Berries x={170} y={210} />
        {[[220, 40, 3], [238, 72, 2], [205, 200, 2.5], [250, 120, 2], [100, 250, 2]].map(([cx, cy, r]) => (
          <circle key={cx + '-' + cy} cx={cx} cy={cy} r={r} fill="#d4a24c" />
        ))}
      </g>
    </svg>
  )
}

export function Garland() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg className="garland" viewBox="0 0 600 130" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <RoseDefs uid={uid} />
      <g className="sway-slow">
        <GoldLine x={30} y={60} rot={-5} />
        <GoldLine x={570} y={60} rot={185} />
        {[...Array(9)].map((_, i) => (
          <Leaf key={i} x={20 + i * 65} y={30 + (i % 2) * 20} rot={i % 2 ? 70 : 110} s={1.05} uid={uid} alt={i % 3 === 0} />
        ))}
        <Sprig x={120} y={30} rot={20} uid={uid} />
        <Sprig x={480} y={30} rot={160} uid={uid} />
        <Rose x={160} y={45} r={28} p="lilac" uid={uid} />
        <Rose x={230} y={50} r={32} p="peach" uid={uid} />
        <Rose x={300} y={48} r={42} p="rose" uid={uid} />
        <Rose x={370} y={50} r={32} p="blush" uid={uid} />
        <Rose x={440} y={45} r={28} p="lilac" uid={uid} />
        <Blossom x={265} y={88} /><Blossom x={335} y={88} c="#c9a6ff" />
        <Berries x={195} y={90} /><Berries x={405} y={90} />
      </g>
    </svg>
  )
}

/** Soft gold watercolor wash with splatter, for section edges. */
export function Wash({ className = '' }) {
  return (
    <svg className={`wash ${className}`} viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="washg" cx=".3" cy=".7" r=".7">
          <stop offset="0" stopColor="#f2c97d" stopOpacity=".55" />
          <stop offset=".6" stopColor="#f7dca9" stopOpacity=".3" />
          <stop offset="1" stopColor="#fbeacb" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 160 L0 70 Q 60 30 120 80 Q 170 120 230 90 Q 300 60 400 110 L400 160Z" fill="url(#washg)" />
      {[[40, 50, 3], [70, 30, 2], [150, 60, 2.5], [260, 50, 2], [320, 80, 3], [360, 60, 1.8], [20, 90, 2]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#d4a24c" />
      ))}
    </svg>
  )
}


export function Rings() {
  return (
    <svg className="rings" viewBox="0 0 220 170" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dca0" />
          <stop offset=".45" stopColor="#c8933f" />
          <stop offset=".7" stopColor="#f3d18e" />
          <stop offset="1" stopColor="#8f6326" />
        </linearGradient>
      </defs>
      <ellipse cx="85" cy="105" rx="52" ry="48" fill="none" stroke="url(#gold)" strokeWidth="12" />
      <ellipse cx="140" cy="110" rx="48" ry="44" fill="none" stroke="url(#gold)" strokeWidth="11" />
      {/* bow */}
      <g fill="#fbf7f2" stroke="#d8cbbd" strokeWidth="1.5">
        <path d="M112 50 C 80 20, 60 40, 75 62 C 85 72, 105 62, 112 50Z" />
        <path d="M112 50 C 145 20, 165 40, 150 62 C 140 72, 120 62, 112 50Z" />
        <path d="M108 54 L 95 95 L 104 90 L 110 98 Z" />
        <path d="M116 54 L 130 95 L 121 90 L 114 98 Z" />
        <circle cx="112" cy="52" r="8" />
      </g>
      <circle className="glint" cx="60" cy="72" r="3" fill="#fff" />
    </svg>
  )
}

/** Ring exchange: groom and bride face each other, he slides a ring onto her finger. */
export function Couple() {
  return (
    <svg className="couple" viewBox="0 0 340 330" aria-hidden="true">
      <defs>
        <linearGradient id="cpl-suit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a2f5c" />
          <stop offset=".6" stopColor="#4d3f7a" />
          <stop offset="1" stopColor="#2c2448" />
        </linearGradient>
        <linearGradient id="cpl-gown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7a8c2" />
          <stop offset="1" stopColor="#e2577f" />
        </linearGradient>
        <linearGradient id="cpl-duppata" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3d6" stopOpacity=".95" />
          <stop offset="1" stopColor="#f4c86a" stopOpacity=".8" />
        </linearGradient>
        <radialGradient id="cpl-glow">
          <stop offset="0" stopColor="#fff6d0" />
          <stop offset="1" stopColor="#fff6d0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="170" cy="320" rx="150" ry="8" fill="#e8cfb4" opacity=".6" />
      <circle className="ring-halo" cx="172" cy="160" r="34" fill="url(#cpl-glow)" />

      {/* Groom (left, facing right) */}
      <g className="groom">
        <path d="M86 210 L 84 318 L 108 318 L 114 232 L 120 318 L 144 318 L 140 210Z" fill="#ece4d8" stroke="#d6c9b8" />
        <path d="M80 318 h30 v-6 h-24z M116 318 h32 v-6 h-26z" fill="#2a2320" />
        <path d="M82 112 Q 112 98 140 112 L 146 236 Q 112 246 78 236Z" fill="url(#cpl-suit)" />
        <path d="M112 106 L 112 236" stroke="#e6b450" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
        <path d="M100 108 L 112 128 L 124 108" fill="none" stroke="#e6b450" strokeWidth="2" />
        <path d="M82 150 Q 112 160 146 150" stroke="#e6b450" strokeOpacity=".4" fill="none" />
        <path d="M84 118 Q 72 170 86 214" stroke="url(#cpl-suit)" strokeWidth="16" strokeLinecap="round" fill="none" />
        <path className="g-arm" d="M136 120 Q 152 150 166 160" stroke="#43376b" strokeWidth="15" strokeLinecap="round" fill="none" />
        <path d="M160 158 q 8 -4 14 0 l -2 6 q -6 2 -12 -1z" fill="#c68d66" />
        <rect x="104" y="84" width="16" height="20" rx="5" fill="#c68d66" />
        <path d="M100 64 Q 102 44 122 44 Q 140 46 140 66 L 144 74 L 139 76 Q 140 92 124 96 Q 104 96 100 80Z" fill="#c68d66" />
        <path d="M98 70 Q 94 42 120 40 Q 142 40 142 60 Q 130 52 116 54 Q 106 58 104 74 Z" fill="#1f1814" />
        <path d="M104 86 Q 112 96 124 94" stroke="#2a201b" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
      </g>

      {/* Bride (right, facing left) */}
      <g className="bride">
        <path d="M206 170 Q 182 250 166 318 L 314 318 Q 292 250 262 170Z" fill="url(#cpl-gown)" />
        {[...Array(14)].map((_, i) => (
          <path key={i} transform={`translate(${186 + (i % 7) * 18} ${240 + Math.floor(i / 7) * 38})`} d="M0 -4 L 1.5 0 L 0 4 L -1.5 0Z" fill="#ffe08a" />
        ))}
        <path d="M168 312 Q 240 300 314 312 L 316 318 L 166 318Z" fill="#f4c86a" />
        <path d="M210 112 Q 234 104 258 112 L 264 176 L 204 176Z" fill="#e2577f" />
        <path d="M204 172 Q 234 180 264 172" stroke="#f4c86a" strokeWidth="4" fill="none" />
        <path className="dupatta" d="M252 108 Q 290 150 280 230 Q 276 280 300 316 L 278 316 Q 258 260 262 210 Q 266 150 238 112Z" fill="url(#cpl-duppata)" />
        <path className="b-arm" d="M214 120 Q 196 150 182 162" stroke="#c99470" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M216 124 l -6 10" stroke="#f4c86a" strokeWidth="3" />
        <ellipse cx="178" cy="164" rx="7" ry="4.5" fill="#c99470" />
        <rect x="224" y="86" width="14" height="20" rx="5" fill="#c99470" />
        <path d="M242 68 Q 240 46 222 46 Q 204 48 204 66 L 200 74 L 205 76 Q 206 92 220 96 Q 238 96 242 82Z" fill="#c99470" />
        <path d="M246 70 Q 250 42 224 40 Q 204 40 202 58 Q 216 52 228 58 Q 236 66 236 84 Q 250 110 256 150 Q 268 100 246 70Z" fill="#2a1d17" />
        <circle cx="248" cy="78" r="7" fill="#2a1d17" />
        <g transform="translate(244 54)"><circle r="3" fill="#fff" /><circle cx="6" cy="4" r="2.5" fill="#ffb3c8" /><circle cx="-2" cy="7" r="2.5" fill="#fff" /></g>
        <circle cx="210" cy="64" r="1.6" fill="#c42d5a" />
        <circle cx="222" cy="92" r="2" fill="#f4c86a" />
      </g>

      {/* ring */}
      <g className="ring-pop">
        <circle cx="172" cy="157" r="5" fill="none" stroke="#e8b54a" strokeWidth="2.5" />
        <path d="M172 149 l 3 -4 l -3 -4 l -3 4z" fill="#dff3ff" stroke="#9ccfe8" strokeWidth=".8" />
      </g>
      <g className="sparkles" fill="#f4c86a">
        <path d="M150 130 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" />
        <path d="M196 128 l1.5 -4 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5z" />
        <path d="M188 186 l1.5 -4 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5z" />
      </g>
      <g className="hearts" fill="#e2577f">
        <path d="M172 92 c-6 -10 -18 -2 -10 8 l10 10 l10 -10 c8 -10 -4 -18 -10 -8z" />
        <path d="M158 60 c-4 -7 -12 -1 -7 5 l7 7 l7 -7 c5 -6 -3 -12 -7 -5z" />
      </g>
    </svg>
  )
}


export function GoldDust() {
  const dots = Array.from({ length: 40 }, (_, i) => ({
    i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    s: 2 + Math.random() * 4,
    d: Math.random() * 4,
  }))
  return (
    <div className="gold-dust" aria-hidden="true">
      {dots.map((p) => (
        <span key={p.i} style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />
      ))}
    </div>
  )
}
