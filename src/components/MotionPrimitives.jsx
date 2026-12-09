import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#b87a1e] via-[#e2a84b] to-[#1c4535] pointer-events-none"
    />
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  href,
  target,
  rel,
  ariaLabel,
  strength = 0.18,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: shouldReduceMotion ? {} : { x: pos.x, y: pos.y },
    whileHover: shouldReduceMotion ? {} : { scale: 1.02 },
    whileTap: shouldReduceMotion ? {} : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 320, damping: 24, mass: 0.6 },
    className,
  };

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} aria-label={ariaLabel} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} aria-label={ariaLabel} {...motionProps}>
      {children}
    </motion.button>
  );
}

export function BouncyCard({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      whileHover={shouldReduceMotion ? {} : { y: -3, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
      transition={{
        type: 'spring',
        stiffness: 140,
        damping: 24,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SolarReveal({ children, className = '', delay = 0, direction = 'up' }) {
  const shouldReduceMotion = useReducedMotion();
  const offset =
    direction === 'up'
      ? { y: 18, x: 0 }
      : direction === 'left'
      ? { x: 18, y: 0 }
      : direction === 'right'
      ? { x: -18, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        type: 'spring',
        stiffness: 140,
        damping: 24,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value, prefix = '', suffix = '', decimals = 0, duration = 1.1, formatIndian = true }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;

    let rafId;
    const startValue = 0;
    const startTime = performance.now();
    const durationMs = duration * 1000;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (value - startValue) * eased;
      setDisplayValue(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, isInView, shouldReduceMotion, duration]);

  const shownValue = shouldReduceMotion ? value : displayValue;
  const formatted = (() => {
    const fixed = Number(shownValue.toFixed(decimals));
    if (formatIndian) {
      return fixed.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    }
    return fixed.toString();
  })();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function SectionHeader({ badge, title, highlight, subtitle, align = 'center' }) {
  return (
    <SolarReveal
      className={`max-w-2xl mb-12 lg:mb-14 ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      }`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium tracking-widest uppercase mb-3.5 bg-[#1c4535]/8 text-[#1c4535] dark:bg-white/[0.06] dark:text-[#e2a84b] border border-[#1c4535]/12 dark:border-white/10">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#17211c] dark:text-[#eef2f5] leading-[1.16]">
        {title}{' '}
        {highlight && (
          <span className="text-[#b87a1e] dark:text-[#e2a84b]">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-[#4e5b53] dark:text-[#9aa7b4] leading-relaxed">
          {subtitle}
        </p>
      )}
    </SolarReveal>
  );
}
