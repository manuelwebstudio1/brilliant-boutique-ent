export function canUse3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const canvas = document.createElement("canvas");
  const gl =
    canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
    canvas.getContext("experimental-webgl");
  if (!gl) return false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType === "slow-2g" || nav.connection?.effectiveType === "2g") {
    return false;
  }
  if ((nav.deviceMemory ?? 8) <= 2) return false;

  return true;
}
