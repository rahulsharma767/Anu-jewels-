import { useLightbox } from './Lightbox'

/**
 * A jewellery tile. Opens the in-page lightbox (never WhatsApp).
 * kind: piece (cut-out jewellery on emerald spotlight) | photo (portrait photo) | wide (landscape photo)
 */
export default function Tile({ piece, list, index, className = '', size = 'grid', style, tabIndex }) {
  const open = useLightbox()
  const { col, n, tag, src } = piece
  const kind = col.kind
  const ratio = kind === 'wide' ? 'aspect-[5/4]' : 'aspect-[4/5]'
  const label = `${col.name}, Design ${n}${tag ? `, ${tag.replace('″', ' inch').replace('″', ' inch')}` : ''}`

  return (
    <button
      type="button"
      className={`tile group ${className}`}
      style={style}
      tabIndex={tabIndex}
      data-tilt={size === 'grid' ? 9 : 6}
      data-key={piece.key}
      aria-label={`View ${label}`}
      onClick={(e) => open(list, index, e.currentTarget)}
    >
      <span data-tilt-card className={`tile-card block ${kind === 'piece' ? 'spot' : 'bg-ink-2'}`}>
        <span className={`relative block overflow-hidden ${ratio}`}>
          {kind === 'piece' ? (
            <img
              src={src}
              alt={label}
              decoding="async"
              loading="lazy"
              draggable="false"
              className="tile-img absolute inset-[7%_10%_9%] h-[84%] w-[80%] object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,.45)]"
            />
          ) : (
            <img src={src} alt={label} decoding="async" loading="lazy" draggable="false" className="tile-img absolute inset-0 h-full w-full object-cover" />
          )}
          {kind !== 'piece' && <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />}
          <span className="tile-spot" />
          <span className="tile-glint" style={{ '--gd': `${(index % 7) * 0.9}s` }} />
          <span className="tile-view">View <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8M6 2l3 3-3 3" stroke="currentColor" fill="none" /></svg></span>
        </span>
        {size === 'grid' && (
          <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-hair/60 bg-ink-2/80 px-3.5 py-3 sm:px-4">
            <span className="text-[11px] font-semibold uppercase tracking-[.2em] text-cream/85">Design {n}</span>
            {tag && <span className="text-[11px] font-medium tracking-wider text-gold">{tag}</span>}
          </span>
        )}
      </span>
    </button>
  )
}
