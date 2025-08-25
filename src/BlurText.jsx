import { motion } from 'framer-motion';
import { useEffect, useRef, useState, useMemo, Children, isValidElement, cloneElement } from 'react';

const buildKeyframes = (from, steps) => {
  const keys = new Set([
    ...Object.keys(from),
    ...steps.flatMap((s) => Object.keys(s)),
  ]);

  const keyframes = {};
  keys.forEach((k) => {
    keyframes[k] = [from[k], ...steps.map((s) => s[k])];
  });
  return keyframes;
};

// Recursively flatten and split text (or elements) into animatable units
const extractSegments = (node, animateBy) => {
  const segments = [];

  const processNode = (child, inheritedProps = {}) => {
    if (typeof child === 'string') {
      const parts = animateBy === 'words' ? child.split(/(\s+)/) : [...child];
      parts.forEach((part, index) => {
        if (part === '' && animateBy === 'words') return;
        segments.push({ content: part, props: inheritedProps });
      });
    } else if (isValidElement(child)) {
      const combinedProps = { ...inheritedProps, ...child.props };
      Children.forEach(child.props.children, (nestedChild) =>
        processNode(nestedChild, combinedProps)
      );
    }
  };

  processNode(node);
  return segments;
};

const BlurText = ({
  text = '',
  delay = 200,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  animationFrom,
  animationTo,
  easing = (t) => t,
  onAnimationComplete,
  stepDuration = 0.35,
}) => {
  const segments = useMemo(() => extractSegments(text, animateBy), [text, animateBy]);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(ref.current);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const defaultFrom = useMemo(
    () =>
      direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, y: -50 }
        : { filter: 'blur(10px)', opacity: 0, y: 50 },
    [direction]
  );

  const defaultTo = useMemo(
    () => [
      {
        filter: 'blur(5px)',
        opacity: 0.5,
        y: direction === 'top' ? 5 : -5,
      },
      { filter: 'blur(0px)', opacity: 1, y: 0 },
    ],
    [direction]
  );

  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;

  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, i) =>
    stepCount === 1 ? 0 : i / (stepCount - 1)
  );

  return (
    <p
      ref={ref}
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap' }}
    >
      {segments.map((segment, index) => {
        const animateKeyframes = buildKeyframes(fromSnapshot, toSnapshots);

        const spanTransition = {
          duration: totalDuration,
          times,
          delay: (index * delay) / 1000,
          ease: easing,
        };

        const { content, props } = segment;
        const children = content === ' ' ? '\u00A0' : content;

        return (
          <motion.span
            key={index}
            className={`inline-block will-change-[transform,filter,opacity] ${props?.className ?? ''}`}
            style={props?.style}
            initial={fromSnapshot}
            animate={inView ? animateKeyframes : fromSnapshot}
            transition={spanTransition}
            onAnimationComplete={
              index === segments.length - 1 ? onAnimationComplete : undefined
            }
          >
            {children}
          </motion.span>
        );
      })}
    </p>
  );
};

export default BlurText;
