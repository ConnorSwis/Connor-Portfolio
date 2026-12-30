import { useMediaQuery } from "../hooks/useMediaQuery";
import type { ProjectDemo } from "../types/portfolio";

export function DemoVideo({ demo }: { demo: ProjectDemo }) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <figure className="demo">
      <video
        aria-label={demo.alt}
        autoPlay={!reducedMotion}
        controls
        height={360}
        loop
        muted
        playsInline
        poster={demo.poster}
        preload="metadata"
        src={demo.src}
        width={640}
      />
      {demo.caption && <figcaption>{demo.caption}</figcaption>}
    </figure>
  );
}
