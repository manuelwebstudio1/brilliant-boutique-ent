"use client";

import { useEffect, useRef } from "react";

type ScrollAnimationControllerProps = {
  enabled: boolean;
  onDelta: (delta: number) => void;
  target: HTMLElement | null;
  progress: number;
};

export function ScrollAnimationController({
  enabled,
  onDelta,
  target,
  progress,
}: ScrollAnimationControllerProps) {
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    if (!enabled || !target) return;

    const onWheel = (event: WheelEvent) => {
      const atEnd = event.deltaY > 0 && progressRef.current >= 0.995;
      const atStart = event.deltaY < 0 && progressRef.current <= 0.005;
      if (atEnd || atStart) return;
      event.preventDefault();
      onDelta(event.deltaY * 0.00055);
    };

    target.addEventListener("wheel", onWheel, { passive: false });
    return () => target.removeEventListener("wheel", onWheel);
  }, [enabled, onDelta, target]);

  return null;
}
