"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { DRAG_THRESHOLD, PRODUCTS, TAP_MAX_MOVE, type Product } from "./products";
import { Link } from "lucide-react";

interface ProductSliderProps {
  /** Called on tap (not drag). Defaults to a console log if omitted. */
  onSelect?: (product: Product) => void;
}

const TRANSITION_MS = 400; // must be >= the longest crossfade duration below

export function ProductSlider({ onSelect }: ProductSliderProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const dragDistance = useRef(0);
  const isTransitioning = useRef(false);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const goTo = useCallback(
    (nextIndex: number) => {
      // Ignore extra nav triggers mid-transition so text, background, and
      // cutout can never fall out of sync with each other.
      if (isTransitioning.current) return;
      isTransitioning.current = true;
      setDirection(nextIndex > index ? 1 : -1);
      setIndex(((nextIndex % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length);
      window.setTimeout(() => {
        isTransitioning.current = false;
      }, prefersReducedMotion ? 0 : TRANSITION_MS);
    },
    [index, prefersReducedMotion]
  );

  const handleDrag = (_e: unknown, info: PanInfo) => {
    dragDistance.current = Math.abs(info.offset.x);
  };

  const handleDragEnd = (_e: unknown, info: PanInfo) => {
    if (isTransitioning.current) return;
    const { offset, velocity } = info;
    if (offset.x < -DRAG_THRESHOLD || velocity.x < -500) {
      goTo(index + 1);
    } else if (offset.x > DRAG_THRESHOLD || velocity.x > 500) {
      goTo(index - 1);
    }
  };

  const handleTap = () => {
    if (dragDistance.current < TAP_MAX_MOVE) {
      const product = PRODUCTS[index];
      if (onSelect) onSelect(product);
      else console.log("Navigate to:", product.href);
    }
    dragDistance.current = 0;
  };

  const product = PRODUCTS[index];

  return (
    <div
     className="relative w-full max-w-full mx-auto  overflow-hidden select-none min-h-[560px] md:min-h-0 md:aspect-[16/10]">
    
      {/* Background crossfade — solid/gradient tint per product */}
      <AnimatePresence initial={false}>
        <motion.div
          key={product.id}
          className="absolute inset-0"
          style={{ background: product.backgroundColor }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : TRANSITION_MS / 1000, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent" />

      <div className="relative h-full flex flex-col md:flex-row items-center justify-between px-8 md:px-14 py-10">
        {/* Text block */}
        <div className="w-full md:w-2/5 text-left padding-left:10 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : TRANSITION_MS / 1000 }}
            >
              <p className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-2 font-sans">
                {product.tag}
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-800 mb-1">
                {product.name}
              </h3>
              <p className="text-sm text-stone-500 font-sans mb-5">{product.size}</p>

              <button
                onClick={handleTap}
                className="text-sm font-sans text-stone-700 border border-stone-400/60 rounded-full px-5 py-2 hover:border-stone-700 hover:bg-white/40 transition-colors"
              >
                View product
              </button>
            
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Draggable product cutout */}
        <div className="relative w-full md:w-1/2 h-56 md:h-72 flex items-center justify-center touch-none">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={product.id}
              custom={direction}
              className="relative w-40 md:w-52 h-full cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              onTap={handleTap}
              initial={{ x: direction * 60, opacity: 0, rotate: direction * 4 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ x: direction * -60, opacity: 0, rotate: direction * -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : TRANSITION_MS / 1000, ease: "easeOut" }}
              whileTap={{ scale: 0.97 }}
            >
              <Image
                src={product.cutoutImage}
                alt={product.name}
                fill
                priority={index === 0}
                className="object-contain pointer-events-none"
                sizes="(max-width: 768px) 160px, 208px"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[11px] tracking-wide text-stone-500 font-sans">
            <span>←</span>
            <span>drag to explore</span>
            <span>→</span>
          </div>
        </div>
      </div>

      <button
        aria-label="Previous product"
        onClick={() => goTo(index - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/50 hover:bg-white/80 backdrop-blur flex items-center justify-center text-stone-700 transition-colors"
      >
        ‹
      </button>
      <button
        aria-label="Next product"
        onClick={() => goTo(index + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/50 hover:bg-white/80 backdrop-blur flex items-center justify-center text-stone-700 transition-colors"
      >
        ›
      </button>

      <div className="absolute bottom-5 right-8 flex gap-2 z-10">
        {PRODUCTS.map((p, i) => (
          <button
            key={p.id}
            aria-label={`Show ${p.name}`}
            onClick={() => goTo(i)}
            className="h-1.5 rounded-full transition-all"
            style={{
              backgroundColor: i === index ? "#57503f" : "#57503f55",
              width: i === index ? "18px" : "6px",
            }}
          />
        ))}
      </div>
    </div>
  );
}