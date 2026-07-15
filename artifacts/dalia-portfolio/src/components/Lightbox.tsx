import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Renders a grid of clickable image thumbnails that open a full-size,
 * navigable lightbox overlay. Self-contained: manages its own open/close
 * and index state, so it can be dropped into any page.
 */
export function ImageGallery({
  images,
  className = "grid grid-cols-2 md:grid-cols-3 gap-4",
  itemClassName = "aspect-[4/3]",
  fit = "cover",
}: {
  images: LightboxImage[];
  className?: string;
  itemClassName?: string;
  fit?: "cover" | "contain";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className={className}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`group relative overflow-hidden bg-muted ${itemClassName} cursor-zoom-in`}
            aria-label={`View image: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`w-full h-full ${fit === "cover" ? "object-cover" : "object-contain"} transition-transform duration-500 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}

function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") onNavigate((index + 1) % images.length);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose, onNavigate]);

  const current = images[index];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-12"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-6 right-6 text-foreground/70 hover:text-foreground transition-colors"
        aria-label="Close"
      >
        <X className="w-7 h-7" />
      </button>

      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((index - 1 + images.length) % images.length);
          }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-foreground/60 hover:text-foreground transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-9 h-9" />
        </button>
      )}

      <img
        src={current.src}
        alt={current.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-[80vh] object-contain"
      />

      {(current.caption || current.alt) && (
        <p className="mt-6 max-w-2xl text-center text-sm text-foreground/70">
          {current.caption || current.alt}
        </p>
      )}

      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((index + 1) % images.length);
          }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-foreground/60 hover:text-foreground transition-colors"
          aria-label="Next image"
        >
          <ChevronRight className="w-9 h-9" />
        </button>
      )}
    </div>,
    document.body
  );
}
