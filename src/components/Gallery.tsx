import { useEffect } from 'react'
import type { ProjectImage } from '../data/projects'

interface GalleryProps {
  title: string
  images: ProjectImage[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Gallery({
  title,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryProps) {
  const current = images[currentIndex]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < images.length - 1

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') hasPrev && onPrev()
      if (e.key === 'ArrowRight') hasNext && onNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext, hasPrev, hasNext])

  return (
    <div className="gallery" onClick={onClose}>
      <div className="gallery__inner" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="gallery__close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          ×
        </button>

        <div className="gallery__main">
          <img src={current.src} alt={current.caption || `${title} screenshot`} />
          {current.caption && (
            <p className="gallery__caption">{current.caption}</p>
          )}
        </div>

        {images.length > 1 && (
          <>
            {hasPrev && (
              <button
                type="button"
                className="gallery__nav gallery__nav--prev"
                onClick={onPrev}
                aria-label="Previous image"
              >
                ‹
              </button>
            )}
            {hasNext && (
              <button
                type="button"
                className="gallery__nav gallery__nav--next"
                onClick={onNext}
                aria-label="Next image"
              >
                ›
              </button>
            )}
            <span className="gallery__counter">
              {currentIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>
    </div>
  )
}
