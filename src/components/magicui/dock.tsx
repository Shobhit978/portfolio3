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
      shouldReduceMotion ? iconSize : iconMagnification,
      iconSize,
    ]
  );

  const width = useSpring(widthSync, {
    mass: shouldReduceMotion ? 0 : 0.1,
    stiffness: shouldReduceMotion ? 1000 : 150,
    damping: shouldReduceMotion ? 1000 : 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onClick={onClick}
      className={cn(
        "flex aspect-square cursor-pointer items-center justify-center rounded-full",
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

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-14 w-fit items-end gap-2 rounded-2xl border border-border bg-background/80 px-4 pb-2 shadow-lg backdrop-blur-md",
        className
      )}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<DockIconProps>, {
            mouseX,
            iconSize,
            iconMagnification,
            iconDistance,
          });
        }
        return child;
      })}
    </motion.div>
  );
}

Dock.Icon = DockIcon;

export { Dock, DockIcon };
