import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";

export default function ImageGallery({ images = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const fallbackImages = [
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800",
  ];

  const displayImages = images.length > 0 ? images : fallbackImages;

  function next() {
    setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  }

  function prev() {
    setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  }

  return (
    <>
      {/* Main gallery */}
      <div className="relative rounded-2xl overflow-hidden group">
        {/* Main image */}
        <div className="aspect-[16/9] md:aspect-[2/1]">
          <img
            src={displayImages[currentIndex]}
            alt={`Property image ${currentIndex + 1}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = fallbackImages[0];
            }}
          />
        </div>

        {/* Expand button */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute top-4 right-4 p-2 rounded-xl bg-black/30 backdrop-blur-sm 
                     text-white hover:bg-black/50 transition-all opacity-0 group-hover:opacity-100"
        >
          <Expand className="w-5 h-5" />
        </button>

        {/* Navigation arrows */}
        {displayImages.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 
                         backdrop-blur-sm text-white hover:bg-black/50 transition-all 
                         opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 
                         backdrop-blur-sm text-white hover:bg-black/50 transition-all 
                         opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Dots indicator */}
        {displayImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {displayImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-200 
                  ${i === currentIndex 
                    ? "bg-white w-6" 
                    : "bg-white/50 hover:bg-white/70"}`}
              />
            ))}
          </div>
        )}

        {/* Image counter */}
        <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/30 
                        backdrop-blur-sm text-white text-xs">
          {currentIndex + 1} / {displayImages.length}
        </div>
      </div>

      {/* Thumbnail strip */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {displayImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden transition-all duration-200
                ${i === currentIndex 
                  ? "ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-dark-900" 
                  : "opacity-60 hover:opacity-100"}`}
            >
              <img
                src={img}
                alt={`Thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = fallbackImages[0];
                }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prev}
            className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <img
            src={displayImages[currentIndex]}
            alt={`Property image ${currentIndex + 1}`}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
            onError={(e) => {
              e.target.src = fallbackImages[0];
            }}
          />

          <button
            onClick={next}
            className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {currentIndex + 1} / {displayImages.length}
          </div>
        </div>
      )}
    </>
  );
}
