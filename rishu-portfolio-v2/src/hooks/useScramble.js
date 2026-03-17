import { useState, useEffect, useRef } from 'react'
import { SCRAMBLE_CHARS, SCRAMBLE_TARGET } from '../data/index.js'

export default function useScramble() {
  const [text, setText]   = useState(SCRAMBLE_TARGET)
  const [done, setDone]   = useState(false)
  const iterRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      iterRef.current += 0.42
      const iter = iterRef.current

      const result = SCRAMBLE_TARGET.split('').map((char, i) => {
        if (i < iter) return char
        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      }).join('')

      setText(result)

      if (iter > SCRAMBLE_TARGET.length + 2) {
        clearInterval(interval)
        setText(SCRAMBLE_TARGET)
        setDone(true)
      }
    }, 38)

    return () => clearInterval(interval)
  }, [])

  return { text, done }
}
