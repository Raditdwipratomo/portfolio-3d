import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";

const ZERO_BOUNDS = { left: 0, right: 0, top: 0, bottom: 0 };

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const Card = ({ style, text, image, alt = "", containerRef }) => {
  const visualRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [constraints, setConstraints] = useState(ZERO_BOUNDS);

  const { rotate, ...positionStyle } = style || {};

  const measureBounds = useCallback(() => {
    const container = containerRef?.current;
    const visual = visualRef.current;
    if (!container || !visual) return;

    const cRect = container.getBoundingClientRect();
    const vRect = visual.getBoundingClientRect();
    if (!cRect.width || !cRect.height || !vRect.width || !vRect.height) return;

    const curX = x.get();
    const curY = y.get();

    const baseLeft = vRect.left - curX;
    const baseRight = vRect.right - curX;
    const baseTop = vRect.top - curY;
    const baseBottom = vRect.bottom - curY;

    const rawLeft = cRect.left - baseLeft;
    const rawRight = cRect.right - baseRight;
    const rawTop = cRect.top - baseTop;
    const rawBottom = cRect.bottom - baseBottom;

    const next = {
      left: rawLeft <= rawRight ? rawLeft : (rawLeft + rawRight) / 2,
      right: rawLeft <= rawRight ? rawRight : (rawLeft + rawRight) / 2,
      top: rawTop <= rawBottom ? rawTop : (rawTop + rawBottom) / 2,
      bottom: rawTop <= rawBottom ? rawBottom : (rawTop + rawBottom) / 2,
    };

    const clampedX = clamp(curX, next.left, next.right);
    const clampedY = clamp(curY, next.top, next.bottom);
    if (clampedX !== curX) x.set(clampedX);
    if (clampedY !== curY) y.set(clampedY);

    setConstraints((prev) =>
      prev.left === next.left &&
      prev.right === next.right &&
      prev.top === next.top &&
      prev.bottom === next.bottom
        ? prev
        : next
    );
  }, [containerRef, x, y]);

  useLayoutEffect(() => {
    let active = true;
    const runMeasure = () => {
      if (active) measureBounds();
    };

    const rafId = requestAnimationFrame(runMeasure);
    const ro = new ResizeObserver(runMeasure);
    if (containerRef?.current) ro.observe(containerRef.current);
    if (visualRef.current) ro.observe(visualRef.current);

    window.addEventListener("resize", runMeasure);
    document.fonts?.ready?.then(runMeasure);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", runMeasure);
    };
  }, [containerRef, measureBounds]);

  const handlePointerDown = (e) => {
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore synthetic events that lack a capturable pointerId
    }
  };

  return (
    <motion.div
      style={{ ...positionStyle, x, y }}
      className="absolute z-10 cursor-grab active:cursor-grabbing select-none touch-none"
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.08, zIndex: 30 }}
      drag
      dragConstraints={constraints}
      dragElastic={0}
      dragMomentum={false}
      onPointerDown={handlePointerDown}
    >
      {image && !text ? (
        <img
          ref={visualRef}
          className="w-12 sm:w-14 h-auto pointer-events-none select-none"
          src={image}
          alt={alt}
          draggable={false}
          onLoad={measureBounds}
          onDragStart={(e) => e.preventDefault()}
          style={rotate ? { transform: `rotate(${rotate})` } : undefined}
        />
      ) : (
        <div
          ref={visualRef}
          style={rotate ? { transform: `rotate(${rotate})` } : undefined}
          className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base text-center whitespace-nowrap rounded-full ring ring-white/15 font-light bg-storm shadow-md"
        >
          {text}
        </div>
      )}
    </motion.div>
  );
};

export default Card;
