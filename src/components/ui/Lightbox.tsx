import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Img = { src: string; alt: string };

type Props = {
  images: Img[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
};

/** Accessible full-screen image viewer with keyboard navigation. */
export function Lightbox({ images, index, onClose, onChange }: Props) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index! + 1) % images.length);
      if (e.key === "ArrowLeft") onChange((index! - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, index, images.length, onClose, onChange]);

  const btn =
    "absolute grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-gold hover:text-navy";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-navy-900/95 p-4"
          onClick={onClose}
        >
          <button type="button" className={`${btn} right-4 top-4`} onClick={onClose} aria-label="Close gallery">
            <X className="h-5 w-5" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className={`${btn} left-3 top-1/2 -translate-y-1/2`}
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index! - 1 + images.length) % images.length);
                }}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className={`${btn} right-3 top-1/2 -translate-y-1/2`}
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index! + 1) % images.length);
                }}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <motion.figure
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-h-[88vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[index!].src.replace(/w=\d+/, "w=1800")}
              alt={images[index!].alt}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-lift"
            />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              {images[index!].alt} · {index! + 1} / {images.length}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
