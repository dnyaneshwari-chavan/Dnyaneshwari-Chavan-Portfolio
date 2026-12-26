import { useEffect, useState } from 'react'

export function useTyping(words) {
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i]
    let delay = deleting ? 40 : 90
    if (!deleting && len === word.length) delay = 1500
    const t = setTimeout(() => {
      if (!deleting && len === word.length) setDeleting(true)
      else if (deleting && len === 0) {
        setDeleting(false)
        setI((i + 1) % words.length)
      } else setLen(len + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(t)
  }, [i, len, deleting, words])

  return words[i].slice(0, len)
}

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
