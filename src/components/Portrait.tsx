"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface PortraitProps {
  src?: string;
  alt?: string;
  className?: string;
  /** Pointer parallax: photo and plate drift in opposite directions for depth. */
  parallax?: boolean;
}

/** Cartridge-cut photo with a mustard offset plate. Put your photo at /public/anuj.webp. */
export default function Portrait({ src = "/anuj.webp", alt = "Portrait of Anuj Gupta", className = "", parallax = false }: PortraitProps) {
  const [failed, setFailed] = useState(false); // photo file missing -> keep the "AG" initials
  const imgRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18, mass: 0.6 };
  const photoX = useSpring(useMotionValue(0), spring);
  const photoY = useSpring(useMotionValue(0), spring);
  const plateX = useSpring(px, spring);
  const plateY = useSpring(py, spring);

  // onError can fire before React hydrates, so also check the element's real state on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  useEffect(() => {
    if (!parallax || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      photoX.set(nx * -8); photoY.set(ny * -8);
      px.set(nx * 12); py.set(ny * 12);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [parallax, reduce, photoX, photoY, px, py]);

  return (
    <div className={`relative ${className}`}>
      <motion.div aria-hidden style={{ x: plateX, y: plateY }} className="plate cartridge absolute inset-0 translate-x-4 translate-y-4 bg-mustard" />
      <motion.div style={{ x: photoX, y: photoY }} className="cartridge relative aspect-[4/5] w-full overflow-hidden bg-recess">
        <div aria-hidden className="absolute inset-0 flex items-center justify-center font-display text-8xl font-bold text-ink/25">AG</div>
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef} src={src} alt={alt} onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </motion.div>
    </div>
  );
}
