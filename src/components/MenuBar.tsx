import { useAtlantaTime } from "../hooks/useAtlantaTime";
import { goToSection } from "../lib/sectionNavigation";
import { RouteLink } from "./RouteLink";

const sections = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Timeline" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

type MenuBarProps = {
  currentSection?: string;
};

export function MenuBar({ currentSection }: MenuBarProps) {
  const time = useAtlantaTime();

  return (
    <header className="menubar">
      <div className="menubar-inner">
        <RouteLink
          className="menu-home"
          onClick={() => window.scrollTo(0, 0)}
          to="/"
        >
          Connor Swislow
        </RouteLink>
        <nav aria-label="Main">
          {sections.map((section) => (
            <button
              aria-current={
                section.id === currentSection ? "location" : undefined
              }
              className="menu-item"
              key={section.id}
              onClick={() => goToSection(section.id)}
              type="button"
            >
              {section.label}
            </button>
          ))}
        </nav>
        <p className="menu-clock">Atlanta {time}</p>
      </div>
    </header>
  );
}
