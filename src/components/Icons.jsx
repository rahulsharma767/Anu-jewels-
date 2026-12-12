const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Chat = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}>
    <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3Z" />
    <path d="M8.6 9.2c.3 2.4 2.2 4.6 4.8 5.6l1.3-1.2 2 .9-.4 1.7c-4 .2-8.2-3.6-8.5-7.8l1.6-.6.9 2-1.2 1" strokeWidth="1.1" />
  </svg>
)
export const Arrow = ({ dir = 'right', ...p }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p} style={{ transform: dir === 'left' ? 'scaleX(-1)' : dir === 'down' ? 'rotate(90deg)' : undefined }}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)
export const Close = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Spark = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M12 2.5c.6 4.8 4.7 8.9 9.5 9.5-4.8.6-8.9 4.7-9.5 9.5-.6-4.8-4.7-8.9-9.5-9.5 4.8-.6 8.9-4.7 9.5-9.5Z" /></svg>
)
export const Insta = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r=".6" fill="currentColor" /></svg>
)
export const Pin = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const Phone = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M5 3.5h3.2l1.6 4.2-2 1.4a11 11 0 0 0 5.1 5.1l1.4-2 4.2 1.6V17a3 3 0 0 1-3.2 3A15.6 15.6 0 0 1 2 6.7a3 3 0 0 1 3-3.2Z" /></svg>
)

const WHY_PATHS = {
  gem: <><path d="M6 3h12l3 6-9 12L3 9l3-6Z" /><path d="M3 9h18M9 3l3 18M15 3l-3 18" /></>,
  store: <><path d="M4 9.5 5.5 4h13L20 9.5" /><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" /><path d="M5 11v9h14v-9M10 20v-5h4v5" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1.4" /></>,
  box: <><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" /><path d="M3 7.5 12 12l9-4.5M12 12v9" /></>,
  pin: <><circle cx="12" cy="10" r="6.5" /><path d="M10.5 13.5 9 21M12 7.5v5" /></>,
  route: <><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="6" r="2.2" /><path d="M8.2 18H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.8" /></>,
}
export const WhyIcon = ({ name, ...p }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...base} strokeWidth="1.2" {...p}>{WHY_PATHS[name]}</svg>
)
