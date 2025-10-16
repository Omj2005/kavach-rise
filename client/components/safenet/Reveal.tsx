import type {
  CSSProperties,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from "react";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  once?: boolean;
} & HTMLAttributes<HTMLElement>;

const directionMap: Record<Direction, { hidden: string }> = {
  up: "translate-y-8",
  down: "-translate-y-8",
  left: "translate-x-10",
  right: "-translate-x-10",
};

export function Reveal({
  as,
  children,
  className,
  delay = 0,
  duration = 800,
  direction = "up",
  once = true,
  ...rest
}: RevealProps) {
  const Component = (as ?? "div") as ElementType;
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ once });

  const hiddenTranslation =
    directionMap[direction]?.hidden ?? directionMap.up.hidden;

  const style: CSSProperties = {
    transitionDelay: `${delay}ms`,
    transitionDuration: `${duration}ms`,
  };

  return (
    <Component
      ref={ref as any}
      className={cn(
        "transform-gpu opacity-0 transition-all ease-out will-change-auto",
        "duration-700",
        hiddenTranslation,
        isVisible &&
          cn(
            "opacity-100",
            direction === "up" && "translate-y-0",
            direction === "down" && "translate-y-0",
            direction === "left" && "translate-x-0",
            direction === "right" && "translate-x-0",
          ),
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
}
