import { useEffect, useRef } from 'react'
import video from '../../../assets/home/handover.mp4'
import poster from '../../../assets/home/handover.webp'

// Real footage of the hand-over, downloaded only when its step first comes up and played only while it's showing
export default function HandoverVideo({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!playing) return element.pause()
    if (!element.src) element.src = video
    element.play().catch(() => {}) // the poster stays if the browser won't play it
  }, [playing])
  // The still is set here rather than in the HTML, where it would download ahead of the picture at the top of the page
  useEffect(() => {
    if (ref.current) ref.current.poster = poster
  }, [])
  return <video ref={ref} muted loop playsInline preload="none" aria-label="The robot holding out an apple to a person standing at the table" />
}
