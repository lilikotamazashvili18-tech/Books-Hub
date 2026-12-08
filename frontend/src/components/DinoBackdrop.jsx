
import { useEffect, useState } from 'react'

const TILE_W = 1400
const TILE_H = 1300

function ChristmasTree({ x, y, size = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      <rect x="88" y="170" width="24" height="38" rx="5" fill="#8b542d" />

      <path d="M100 8 L35 100 L165 100 Z" fill="#08743f" />
      <path d="M100 48 L20 145 L180 145 Z" fill="#086538" />
      <path d="M100 90 L5 185 L195 185 Z" fill="#07552f" />

      <path d="M48 82 Q100 115 150 82" fill="none" stroke="#ffcf24" strokeWidth="5" />
      <path d="M30 125 Q100 165 170 125" fill="none" stroke="#ed102e" strokeWidth="5" />
      <path d="M15 165 Q100 205 185 165" fill="none" stroke="#ffcf24" strokeWidth="5" />

      <circle cx="75" cy="75" r="7" fill="#ed102e" />
      <circle cx="125" cy="90" r="7" fill="#fff" />
      <circle cx="55" cy="125" r="8" fill="#ffcf24" />
      <circle cx="145" cy="130" r="8" fill="#ed102e" />
      <circle cx="100" cy="150" r="8" fill="#fff" />
      <circle cx="65" cy="170" r="7" fill="#ed102e" />
      <circle cx="140" cy="175" r="7" fill="#ffcf24" />

      <path d="M100 -8 L106 5 L120 7 L110 17 L113 31 L100 24 L87 31 L90 17 L80 7 L94 5 Z"
        fill="#ffcf24" stroke="#e5a900" strokeWidth="2" />

      <circle cx="100" cy="105" r="5" fill="#ffcf24" />
      <circle cx="82" cy="145" r="5" fill="#fff" />
      <circle cx="125" cy="160" r="5" fill="#fff" />
    </g>
  )
}

function Bauble({ x, y, color, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 -22 V-10" stroke="#b58b32" strokeWidth="3" />
      <rect x="-5" y="-12" width="10" height="6" rx="2" fill="#b58b32" />
      <circle cy="0" r="12" fill={color} />
      <circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".65" />
    </g>
  )
}

function Garland({ x, y, width = 250 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 Q${width / 2} 65 ${width} 0`}
        fill="none" stroke="#08743f" strokeWidth="9" strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle
          key={i}
          cx={(width / 6) * i}
          cy={Math.sin((i / 6) * Math.PI) * 65}
          r="7"
          fill={i % 2 ? '#ffcf24' : '#ed102e'}
        />
      ))}
    </g>
  )
}

function useScale() {
  const get = () => window.innerWidth < 600 ? 0.5 : window.innerWidth < 960 ? 0.7 : 1
  const [scale, setScale] = useState(get)

  useEffect(() => {
    const onResize = () => setScale(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return scale
}

export default function DinoBackdrop() {
  const scale = useScale()

  return (
    <div className="dino-backdrop" aria-hidden="true">
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id="dino-tile"
            patternUnits="userSpaceOnUse"
            width={TILE_W}
            height={TILE_H}
            patternTransform={`scale(${scale})`}
          >
            <ChristmasTree x={40} y={30} size={0.85} rotate={-5} />
            <ChristmasTree x={390} y={250} size={0.65} rotate={5} />
            <ChristmasTree x={850} y={30} size={1.05} />
            <ChristmasTree x={1120} y={650} size={0.75} rotate={-5} />
            <ChristmasTree x={250} y={850} size={0.9} rotate={4} />

            <Garland x={250} y={170} width={260} />
            <Garland x={850} y={500} width={300} />
            <Garland x={30} y={650} width={230} />
            <Garland x={650} y={1050} width={300} />

            <Bauble x={320} y={520} color="#ed102e" size={1.2} />
            <Bauble x={720} y={170} color="#ffcf24" />
            <Bauble x={1250} y={350} color="#08743f" size={1.3} />
            <Bauble x={600} y={800} color="#ed102e" />
            <Bauble x={1050} y={1100} color="#ffcf24" size={1.2} />

            <circle cx="600" cy="350" r="5" fill="#ffcf24" />
            <circle cx="760" cy="650" r="6" fill="#ed102e" />
            <circle cx="1300" cy="900" r="5" fill="#ffcf24" />
            <circle cx="80" cy="1100" r="6" fill="#ed102e" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#dino-tile)" />
      </svg>
    </div>
  )
}
