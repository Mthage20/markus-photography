"use client";

import React, { useState, useMemo } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { motion, AnimatePresence } from "framer-motion";

// --- Custom type for slides ---
type CustomSlide = {
  src: string;
  description?: string;
};

// --- Helper: EXIF formatter ---
function formatExif(exif: Record<string, string>): string {
  return Object.entries(exif)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

interface Photo {
  src: string;
  exif?: Record<string, string>;
}

interface GalleryProps {
  photos: Photo[];
}

export default function Gallery({ photos }: GalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [showExif, setShowExif] = useState(false);

  // ✅ useMemo to prevent re-creating the slides array on every render
  const slides = useMemo(
    () =>
      photos.map(
        (p) =>
          ({
            src: p.src,
            description: p.exif ? formatExif(p.exif) : "No EXIF data available",
          } as CustomSlide)
      ),
    [photos]
  );

  return (
    <div className="w-full">
      {/* --- Image grid --- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {photos.map((photo, i) => (
          <button
            key={`photo-${i}`}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            className="relative group"
          >
            <img
              src={photo.src}
              alt=""
              className="w-full h-full object-cover rounded-xl group-hover:opacity-80 transition"
            />
          </button>
        ))}
      </div>

      {/* --- Lightbox with EXIF toggle --- */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
          slide: ({ slide }) => {
            const customSlide = slide as CustomSlide;

            return (
              <div
                key={`slide-${customSlide.src}`}
                className="relative flex items-center justify-center w-full h-full"
              >
                <img
                  src={customSlide.src}
                  alt=""
                  className="max-w-full max-h-full object-contain mx-auto"
                />

                {/* --- EXIF Overlay --- */}
                <AnimatePresence>
                  {showExif && customSlide.description && (
                    <motion.div
                      key={`exif-${customSlide.src}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                      className="absolute bottom-10 left-10 bg-black/60 backdrop-blur-md rounded-xl px-6 py-4 text-sm text-neutral-100 max-w-sm shadow-lg"
                    >
                      <pre className="whitespace-pre-wrap font-sans leading-relaxed">
                        {customSlide.description}
                      </pre>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* --- Toggle Button --- */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // prevent Lightbox from re-handling click
                    setShowExif((prev) => !prev);
                  }}
                  className="absolute top-6 right-6 bg-black/60 hover:bg-black/80 text-white px-4 py-2 rounded-lg text-sm transition"
                >
                  {showExif ? "Hide EXIF" : "Show EXIF"}
                </button>
              </div>
            );
          },
        }}
      />
    </div>
  );
}
