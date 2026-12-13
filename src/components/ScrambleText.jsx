import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>'

export default function ScrambleText({ text, className = '', triggerOnHover = true }) {
  const [display, setDisplay] = useState(text)
  const intervalRef = useRef(null)

  const runScramble = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobileOrTouch =
      window.innerWidth < 768 || window.matchMedia('(hover: none)').matches

    if (reduced || isMobileOrTouch) {
      setDisplay(text)
      return
    }

    let iteration = 0
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' '
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join(''),
      )
      iteration += 0.55
      if (iteration >= text.length) {
        clearInterval(intervalRef.current)
        setDisplay(text)
      }
    }, 26)
  }

  useEffect(() => {
    runScramble()
    return () => clearInterval(intervalRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  )
}
