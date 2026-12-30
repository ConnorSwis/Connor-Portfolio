export const EXPAND_EVENT = "window-expand";

let pendingSection: string | null = null;

const scrollAndFocus = (id: string) => {
  const section = document.getElementById(id);
  section?.scrollIntoView({ block: "start" });
  section?.focus({ preventScroll: true });
};

// Expands the window if it is collapsed, then scrolls to it.
export const revealSection = (id: string) => {
  const wasCollapsed =
    document.getElementById(id)?.dataset.collapsed === "true";

  window.dispatchEvent(new CustomEvent(EXPAND_EVENT, { detail: id }));

  if (wasCollapsed) {
    // Wait for the unshade transition so the page is tall enough to scroll.
    window.setTimeout(() => scrollAndFocus(id), 200);
  } else {
    window.requestAnimationFrame(() => scrollAndFocus(id));
  }
};

// Section ids only exist on the home page. From elsewhere, go home first.
export const goToSection = (id: string) => {
  if (document.getElementById(id)) {
    revealSection(id);
    return;
  }

  pendingSection = id;
  window.location.hash = "#/";
};

export const takePendingSection = (): string | null => {
  const id = pendingSection;
  pendingSection = null;
  return id;
};
