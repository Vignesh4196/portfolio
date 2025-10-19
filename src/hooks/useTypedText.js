import { useEffect, useState } from 'react'

export default function useTypedText(words = [], speed = 90, pause = 1600) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (index >= words.length) return
    const timeout = setTimeout(() => {
      if (!reverse) {
        if (subIndex < words[index].length) {
          setSubIndex(s => s + 1)
        } else {
          setReverse(true)
        }
      } else {
        if (subIndex > 0) {
          setSubIndex(s => s - 1)
        } else {
          setReverse(false)
          setIndex(i => (i + 1) % words.length)
        }
      }
    }, reverse ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, words, speed])

  useEffect(() => {
    const int = setInterval(() => setBlink(b => !b), 500)
    return () => clearInterval(int)
  }, [])

  return { text: words[index].slice(0, subIndex), blink }
}
