import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from './useReveal.js'

// words must be a stable array (define it outside components).
export function useTypewriter(
  words,
  { typeSpeed = 80, deleteSpeed = 40, pause = 1600 } = {}
) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const word = words[index]
    let timeout

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deleteSpeed : typeSpeed
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, reduced, typeSpeed, deleteSpeed, pause])

  return reduced ? words[0] : text
}
