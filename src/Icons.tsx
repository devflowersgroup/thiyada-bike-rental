export function WhatsApp({ size = 22 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M12.03.75c-6.18 0-11.21 5-11.21 11.17 0 1.98.52 3.92 1.51 5.62L.72 23.43l6.04-1.58a11.3 11.3 0 0 0 5.26 1.31c6.2 0 11.26-5.02 11.26-11.2C23.28 5.77 18.23.75 12.03.75Zm0 1.96a9.25 9.25 0 0 1 9.29 9.25c0 5.1-4.18 9.24-9.3 9.24-1.67 0-3.3-.44-4.72-1.28l-.34-.2-3.46.91.92-3.36-.22-.36A9.18 9.18 0 0 1 2.78 12c0-5.14 4.14-9.29 9.25-9.29Z"/>
    <path d="M7.99 6.78c-.23 0-.57.09-.87.43-.31.34-1.15 1.12-1.15 2.74 0 1.61 1.18 3.17 1.34 3.39.17.22 2.34 3.55 5.65 4.92 2.77 1.14 3.49.73 4.11.48.63-.24 2.03-.83 2.03-2.65 0-.29-.1-.41-.38-.54l-2.73-1.3c-.28-.12-.53-.15-.72.13l-1.19 1.43c-.19.22-.4.25-.72.1-1.54-.78-3.04-2.09-3.93-3.51-.19-.31-.03-.48.1-.61.17-.17.73-.85.87-1.13.13-.27.09-.49 0-.69L9.15 7.32c-.2-.49-.47-.54-.66-.54Z" transform="translate(.9 .6) scale(.92)"/>
  </svg>
}

export function Helmet() {
  return <svg width="41" height="41" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 29c-2-5-2-11 1-16C9 7 15 4 22 4c9 0 15 5 18 13l-4 7 3 7c.6 1.4 0 3-1.6 3.4l-18 5L5 29Z"/>
    <path d="m39 16-17 2c-1.6.2-2.1 1.8-1.2 3l3.6 4.5c.8 1 2.4 1.6 3.6 1.4l9-1.3M6 28l14 7 10-3M10 17c1.5-4.4 5.5-7 10-8"/>
    <circle cx="15" cy="22" r="1.2" fill="currentColor"/>
  </svg>
}

export function Burst() {
  const points = Array.from({length: 38}, (_, i) => {
    const r = i % 2 ? 82 : 96
    const a = Math.PI * i / 19
    return [100 + Math.round(Math.sin(a)*r), 100 - Math.round(Math.cos(a)*r)].join(',')
  }).join(' ')
  return <svg viewBox="0 0 200 200" aria-hidden>
    <polygon points={points} fill="#ffd34f" stroke="black" strokeWidth="4" strokeLinejoin="round"/>
  </svg>
}
