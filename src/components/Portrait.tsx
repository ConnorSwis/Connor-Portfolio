import { useEffect, useState } from "react";

export function Portrait() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    new Image().src = "/profile_hd.webp";
  }, []);

  return (
    <button
      aria-label="Show the high resolution portrait of Connor Swislow"
      aria-pressed={isPinned}
      className="portrait"
      onClick={() => setIsPinned((pinned) => !pinned)}
      // Touch also fires pointer enter, which would defeat tap-to-toggle.
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      type="button"
    >
      <img
        alt="Portrait of Connor Swislow"
        height={800}
        src={
          isHovered || isPinned ? "/profile_hd.webp" : "/profile_retro.webp"
        }
        width={600}
      />
    </button>
  );
}
