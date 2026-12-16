"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import Shape from "./Shape";

/** Renders the 3D blob, pausing while off screen and skipping it entirely for reduced motion. */
const HeroCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(true);

  useEffect(() => {
    setMotionAllowed(
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "150px" }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      {motionAllowed && (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={isVisible ? "always" : "never"}
          gl={{ antialias: false, powerPreference: "low-power" }}
        >
          <Suspense fallback={null}>
            <Shape />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
};

export default HeroCanvas;
