"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
}

export default function BlurFadeText({
  text,
  className,
  variant,
  characterDelay = 0.03,
  delay = 0,
  yOffset = 8,
  animateByCharacter = false,
}: BlurFadeTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();

  const variants = variant || {
    hidden: {
      y: yOffset,
      opacity: 0,
      filter: "blur(8px)",
    },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  const animation = isInView || shouldReduceMotion ? "visible" : "hidden";

  if (animateByCharacter) {
    return (
      <span ref={ref} className={cn("inline-block", className)}>
        {text.split("").map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            data-blur-fade
            initial="hidden"
            animate={animation}
            variants={variants}
            transition={{
              delay: shouldReduceMotion ? 0 : delay + index * characterDelay,
              duration: shouldReduceMotion ? 0 : undefined,
              ease: "easeOut",
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      data-blur-fade
      initial="hidden"
      animate={animation}
      variants={variants}
      transition={{
        delay: shouldReduceMotion ? 0 : delay,
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: "easeOut",
      }}
      className={cn(className)}
    >
      {text}
    </motion.span>
  );
}
