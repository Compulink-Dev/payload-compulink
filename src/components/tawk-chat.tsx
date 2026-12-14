'use client'

import { useEffect } from 'react'

const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID
const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID

export default function TawkChat() {
  useEffect(() => {
    if (!propertyId || !widgetId) return
    if (typeof window === 'undefined') return

    const w = window as Window & {
      Tawk_API?: Record<string, unknown>
      Tawk_LoadStart?: Date
    }
    w.Tawk_API = w.Tawk_API || {}
    w.Tawk_LoadStart = new Date()

    const key = `${propertyId}/${widgetId}`
    if (document.querySelector(`script[data-tawk="${key}"]`)) return

    const script = document.createElement('script')
    script.async = true
    script.src = `https://embed.tawk.to/${key}`
    script.charset = 'UTF-8'
    script.setAttribute('crossorigin', '*')
    script.setAttribute('data-tawk', key)
    document.head.appendChild(script)
  }, [])

  return null
}
