import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { SPRING_PARALLAX } from '../lib/motion';

interface ParallaxImageProps {
  src: string;
  alt: string;
  offset?: number;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export default function ParallaxImage({
  src,
  alt,
  offset = 18,
  width,
  height,
  className = '',
  loading = 'lazy',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const smoothY = useSpring(rawY, SPRING_PARALLAX);

  return (
    <div ref={containerRef} className="w-full h-full overflow-hidden relative">
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        style={prefersReducedMotion ? undefined : { y: smoothY, scale: 1.09 }}
        className={`w-full h-full object-cover block will-change-transform ${className}`}
      />
    </div>
  );
}
