import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import { EASE } from "../../lib/ease";

/** Fade + rise when scrolled into view. Plays once. */
export function Reveal({
  as = "div",
  delay = 0,
  y = 28,
  amount = 0.2,
  className,
  children,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const container = (stagger, delayChildren) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Container that staggers its <StaggerItem/> children into view. */
export function Stagger({
  as = "div",
  stagger = 0.08,
  delayChildren = 0,
  amount = 0.15,
  className,
  children,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={container(stagger, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}

/** Number that counts up the first time it becomes visible. */
export function CountUp({ to, prefix = "", suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {reduce ? to : value}
      {suffix}
    </span>
  );
}
