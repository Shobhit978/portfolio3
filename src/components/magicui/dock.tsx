"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import React, { useRef } from "react";

export interface DockProps {
  className?: string;
  iconSize?: number;
  iconMagnification?: number;
  iconDistance?: number;
  children: React.ReactNode;
}

export interface DockIconProps {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  mouseX?: MotionValue<number>;
  iconSize?: number;
  iconMagnification?: number;
  iconDistance?: number;
}

function DockIcon({
  children,
  className,
  onClick,
  mouseX,
  iconSize = 40,
  iconMagnification = 60,
  iconDistance = 140,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const localMouseX = useMotionValue(Infinity);
  const effectiveMouseX = mouseX ?? localMouseX;
  const shouldReduceMotion = useReducedMotion();

  const distanceCalc = useTransform(effectiveMouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceCalc,
    [-iconDistance, 0, iconDistance],
    [
      iconSize,
      iconMagnification,
      iconSize,
    ]
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width: shouldReduceMotion ? iconSize : width }}
      onClick={onClick}
      className={cn(
        "flex max-w-10 aspect-square cursor-pointer items-center justify-center rounded-full sm:max-w-none",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function Dock({
  children,
  className,
  iconSize = 40,
  iconMagnification = 60,
  iconDistance = 140,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Portfolio"
      onMouseMove={(e) => {
        if (!shouldReduceMotion) mouseX.set(e.clientX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto grid w-fit grid-cols-6 place-items-center gap-1 rounded-2xl border border-border bg-background/80 p-2 shadow-lg backdrop-blur-md sm:flex sm:h-20 sm:items-end sm:gap-2 sm:px-4",
        className
      )}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === DockIcon) {
          return React.cloneElement(child as React.ReactElement<DockIconProps>, {
            mouseX,
            iconSize,
            iconMagnification,
            iconDistance,
          });
        }
        return child;
      })}
    </nav>
  );
}

Dock.Icon = DockIcon;

export { Dock, DockIcon };
