"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { canUse3D } from "@/lib/webgl";
import Image from "next/image";

const ScrollSneaker = dynamic(() => import("@/components/three/ScrollSneaker"), {
  ssr: false,
});

const stages = [
  {
    kicker: "01 — The drop",
    title: "Arrive louder.",
    copy: "A pair can change the whole outfit. Start with footwear that holds the room.",
  },
  {
    kicker: "02 — The craft",
    title: "Form with attitude.",
    copy: "Chunky silhouettes, clean panels, colour that does not whisper. Built to be seen on Nsuta Road.",
  },
  {
    kicker: "03 — The street",
    title: "Wear it in Tarkwa.",
    copy: "From the wall to the pavement. Visit Brilliant Boutique and try the look in person.",
  },
];

export function ScrollStory() {
  const reduced = usePrefersReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    setEnable3D(!reduced && canUse3D() && window.innerWidth >= 768);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=180%",
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => setProgress(self.progress),
      });
    }, pinRef);
    return () => ctx.revert();
  }, [reduced]);

  const stageIndex = Math.min(stages.length - 1, Math.floor(progress * stages.length));
  const stage = stages[stageIndex];

  return (
    <section ref={pinRef} className="relative min-h-[100svh] overflow-hidden bg-ink">
      <div className="mx-auto grid min-h-[100svh] max-w-[1600px] items-center gap-10 px-5 py-24 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-flame">{stage.kicker}</p>
          <h2 className="font-display mt-4 text-5xl tracking-[-0.05em] md:text-7xl">{stage.title}</h2>
          <p className="mt-6 max-w-md text-lg text-mist">{stage.copy}</p>
          <div className="mt-10 flex gap-3">
            {stages.map((item, index) => (
              <span
                key={item.kicker}
                className={`h-px w-16 ${index <= stageIndex ? "bg-flame" : "bg-line"}`}
              />
            ))}
          </div>
        </div>
        <div className="relative h-[46vh] md:h-[70vh]">
          {enable3D ? (
            <ScrollSneaker progress={progress} />
          ) : (
            <div className="relative h-full overflow-hidden">
              <Image
                src="/images/products/uptown-sneakers.png"
                alt="Cloud Uptown sneakers photographed in their box"
                fill
                className="object-contain p-6"
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ transform: `scale(${1 + progress * 0.08}) rotate(${progress * -8}deg)` }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
