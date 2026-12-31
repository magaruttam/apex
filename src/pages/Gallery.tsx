import { useRef, useState } from 'react'
import { Icon } from '../components/Icons.tsx'
import { PageTitle } from '../components/Layout.tsx'
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory, type GalleryItem } from '../data.ts'

type Filter = GalleryCategory | 'all'
const FILTERS: Filter[] = ['all', ...(Object.keys(GALLERY_CATEGORIES) as GalleryCategory[])]
const count = (f: Filter) =>
  f === 'all' ? GALLERY.length : GALLERY.filter((g) => g.category === f).length

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const shown = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter)

  function show(index: number, from: HTMLElement) {
    opener.current = from
    setOpen(index)
    dialog.current?.showModal()
  }

  function close() {
    dialog.current?.close()
  }

  function move(step: number) {
    setOpen((i) => (i === null ? i : (i + step + shown.length) % shown.length))
  }

  return (
    <>
      <PageTitle title="Gallery">Tap any photo to see it larger.</PageTitle>

      <section className="wrap gallery-page" aria-label="Photos">
        <div className="filters" role="group" aria-label="Show photos of">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className="filter"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All photos' : GALLERY_CATEGORIES[f]}
              <span className="filter-count">{count(f)}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          Showing {shown.length} photos
        </p>

        <ul className="photo-rows" key={filter}>
          {shown.map((item, i) => (
            <li
              key={item.file}
              style={{ '--ratio': item.width / item.height } as React.CSSProperties}
            >
              <button type="button" className="photo" onClick={(e) => show(i, e.currentTarget)}>
                <img
                  src={`/images/thumbs/${item.file}`}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading={i < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                {item.sample && import.meta.env.DEV && (
                  <span className="sample-tag">Sample photo</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Viewer
        ref={dialog}
        items={shown}
        index={open}
        onMove={move}
        onClose={close}
        onClosed={() => {
          setOpen(null)
          opener.current?.focus()
        }}
      />
    </>
  )
}

function Viewer({
  ref,
  items,
  index,
  onMove,
  onClose,
  onClosed,
}: {
  ref: React.Ref<HTMLDialogElement>
  items: GalleryItem[]
  index: number | null
  onMove: (step: number) => void
  onClose: () => void
  onClosed: () => void
}) {
  const start = useRef<number | null>(null)
  const item = index === null ? null : items[index]

  return (
    <dialog
      data-lenis-prevent
      ref={ref}
      className="viewer"
      aria-label="Photo viewer"
      onClose={onClosed}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onMove(1)
        if (e.key === 'ArrowLeft') onMove(-1)
      }}
      onPointerDown={(e) => (start.current = e.clientX)}
      onPointerUp={(e) => {
        // A sideways swipe of 50px or more moves to the next or previous photo.
        if (start.current === null) return
        const dx = e.clientX - start.current
        start.current = null
        if (Math.abs(dx) > 50) onMove(dx < 0 ? 1 : -1)
      }}
    >
      {item && index !== null && (
        <div className="viewer-frame">
          <figure className="viewer-photo" key={item.file}>
            <img
              src={`/images/${item.file}`}
              alt={item.alt}
              width={item.width}
              height={item.height}
            />
            <figcaption>
              <span>{item.alt}</span>
              <span className="viewer-meta">
                {GALLERY_CATEGORIES[item.category]}, photo {index + 1} of {items.length}
              </span>
            </figcaption>
          </figure>
          <div className="viewer-controls">
            <button type="button" onClick={() => onMove(-1)} aria-label="Previous photo">
              <Icon name="left" />
            </button>
            <button type="button" onClick={() => onMove(1)} aria-label="Next photo">
              <Icon name="arrow" />
            </button>
            <button type="button" className="viewer-close" onClick={onClose}>
              <Icon name="close" />
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
