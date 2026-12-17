"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

const blobClass =
  "absolute [mix-blend-mode:var(--blending-value)] w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] will-change-transform";

export const BackgroundGradientAnimation = ({
  gradientBackgroundStart = "rgb(108, 0, 162)",
  gradientBackgroundEnd = "rgb(0, 17, 82)",
  firstColor = "18, 113, 255",
  secondColor = "221, 74, 255",
  thirdColor = "100, 220, 255",
  fourthColor = "200, 50, 50",
  fifthColor = "180, 180, 50",
  pointerColor = "140, 100, 255",
  size = "80%",
  blendingValue = "hard-light",
  children,
  className,
  interactive = true,
  containerClassName,
}: {
  gradientBackgroundStart?: string;
  gradientBackgroundEnd?: string;
  firstColor?: string;
  secondColor?: string;
  thirdColor?: string;
  fourthColor?: string;
  fifthColor?: string;
  pointerColor?: string;
  size?: string;
  blendingValue?: string;
  children?: React.ReactNode;
  className?: string;
  interactive?: boolean;
  containerClassName?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const interactiveRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Pause the animation while the card is off screen
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.style.setProperty(
      "--gradient-background-start",
      gradientBackgroundStart
    );
    container.style.setProperty(
      "--gradient-background-end",
      gradientBackgroundEnd
    );
    container.style.setProperty("--first-color", firstColor);
    container.style.setProperty("--second-color", secondColor);
    container.style.setProperty("--third-color", thirdColor);
    container.style.setProperty("--fourth-color", fourthColor);
    container.style.setProperty("--fifth-color", fifthColor);
    container.style.setProperty("--pointer-color", pointerColor);
    container.style.setProperty("--size", size);
    container.style.setProperty("--blending-value", blendingValue);
  }, [
    gradientBackgroundStart,
    gradientBackgroundEnd,
    firstColor,
    secondColor,
    thirdColor,
    fourthColor,
    fifthColor,
    pointerColor,
    size,
    blendingValue,
  ]);

  // Ease the pointer blob towards the cursor without re-rendering React
  useEffect(() => {
    if (!interactive || !isVisible) return;
    const pointer = interactiveRef.current;
    const container = containerRef.current;
    if (!pointer || !container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
    };
    const tick = () => {
      current.x += (target.x - current.x) / 20;
      current.y += (target.y - current.y) / 20;
      pointer.style.transform = `translate3d(${Math.round(
        current.x
      )}px, ${Math.round(current.y)}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    container.addEventListener("mousemove", onMouseMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frame);
    };
  }, [interactive, isVisible]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "w-full h-full absolute overflow-hidden top-0 left-0 bg-[linear-gradient(40deg,var(--gradient-background-start),var(--gradient-background-end))]",
        containerClassName
      )}
    >
      <div className={cn("", className)}>{children}</div>
      <div
        className={cn(
          "gradients-container h-full w-full blur-2xl [transform:translateZ(0)]",
          !isVisible && "[&_*]:![animation-play-state:paused]"
        )}
      >
        <div
          className={cn(
            blobClass,
            "[background:radial-gradient(circle_at_center,_var(--first-color)_0,_var(--first-color)_50%)_no-repeat]",
            "[transform-origin:center_center] animate-first opacity-100"
          )}
        />
        <div
          className={cn(
            blobClass,
            "[background:radial-gradient(circle_at_center,_rgba(var(--second-color),_0.8)_0,_rgba(var(--second-color),_0)_50%)_no-repeat]",
            "[transform-origin:calc(50%-400px)] animate-second opacity-100"
          )}
        />
        <div
          className={cn(
            blobClass,
            "[background:radial-gradient(circle_at_center,_rgba(var(--third-color),_0.8)_0,_rgba(var(--third-color),_0)_50%)_no-repeat]",
            "[transform-origin:calc(50%+400px)] animate-third opacity-100"
          )}
        />
        {interactive && (
          <div
            ref={interactiveRef}
            className={cn(
              "absolute [background:radial-gradient(circle_at_center,_rgba(var(--pointer-color),_0.8)_0,_rgba(var(--pointer-color),_0)_50%)_no-repeat]",
              "[mix-blend-mode:var(--blending-value)] w-full h-full -top-1/2 -left-1/2 opacity-70 will-change-transform"
            )}
          />
        )}
      </div>
    </div>
  );
};
