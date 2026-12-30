import { useEffect, useId, useState, type ReactNode } from "react";
import { EXPAND_EVENT } from "../lib/sectionNavigation";
import { ErrorBoundary } from "./ErrorBoundary";

type WindowProps = {
  title: string;
  // Use "span" when the body brings its own heading.
  titleAs?: "h2" | "span";
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Window({
  title,
  titleAs: Title = "h2",
  id,
  className,
  children,
}: WindowProps) {
  const [isOpen, setIsOpen] = useState(true);
  const bodyId = useId();
  const titleId = useId();

  useEffect(() => {
    const expand = (event: Event) => {
      if ((event as CustomEvent<string>).detail === id) {
        setIsOpen(true);
      }
    };

    window.addEventListener(EXPAND_EVENT, expand);
    return () => window.removeEventListener(EXPAND_EVENT, expand);
  }, [id]);

  return (
    <section
      aria-labelledby={titleId}
      className={className ? `window ${className}` : "window"}
      data-collapsed={!isOpen}
      id={id}
      tabIndex={-1}
    >
      <div className="titlebar">
        <Title className="titlebar-name" id={titleId}>
          {title}
        </Title>
        <button
          aria-controls={bodyId}
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Collapse" : "Expand"} ${title} window`}
          className="shade"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        />
      </div>
      <div className="window-fold" id={bodyId}>
        <div className="window-clip">
          <div className="window-body">
            <ErrorBoundary
              fallback={<p>This section failed to load.</p>}
              name={title}
            >
              {children}
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  );
}
