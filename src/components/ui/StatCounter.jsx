import React, { useState, useRef, useEffect } from 'react'

const StatCounter = ({ value, label, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let start = 0
          const end = parseInt(value.replace(/,/g, ''))
          const duration = 2000
          const stepTime = 20
          const steps = duration / stepTime
          const increment = end / steps
          let current = start
          const timer = setInterval(() => {
            current += increment
            if (current >= end) {
              clearInterval(timer)
              setCount(end)
            } else {
              setCount(Math.floor(current))
            }
          }, stepTime)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary">{count.toLocaleString()}{suffix}</div>
      <div className="text-neutral-600 mt-1">{label}</div>
    </div>
  )
}

export default StatCounter