import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './Lightbox.css';

export function Lightbox({ images = [], currentIndex, onClose, onChangeIndex }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const currentItem = isOpen ? images[currentIndex] : null;
  const src = typeof currentItem === 'string' ? currentItem : currentItem?.src;
  const alt = typeof currentItem === 'string' ? 'Project visual' : currentItem?.alt || 'Project visual';

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close lightbox"
            onClick={onClose}
          >
            <X size={20} />
          </button>

          <motion.div
            className="lightbox__content"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <img src={src} alt={alt} className="lightbox__img" />

            <div className="lightbox__bar">
              <span className="lightbox__caption">{alt}</span>
              {images.length > 1 && (
                <div className="lightbox__controls">
                  <button
                    type="button"
                    className="lightbox__nav-btn"
                    aria-label="Previous image"
                    onClick={() =>
                      onChangeIndex((currentIndex - 1 + images.length) % images.length)
                    }
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <span className="lightbox__counter">
                    {currentIndex + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox__nav-btn"
                    aria-label="Next image"
                    onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
