import { useEffect, useRef } from "react";
import "./App.css";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { useRoute } from "./hooks/useRoute";
import { revealSection, takePendingSection } from "./lib/sectionNavigation";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectPage } from "./pages/ProjectPage";
import { projects } from "./server/portfolioData";

const routeFallback = (
  <main className="desktop">
    <div className="window window-body">
      <h1>View temporarily unavailable</h1>
      <p>This page hit an unexpected rendering issue.</p>
      <p>
        <a href="#/">Return to the home page</a>
      </p>
    </div>
  </main>
);

function App() {
  const route = useRoute();
  const previousRoute = useRef(route);
  const slug = route.match(/^\/projects\/([a-z0-9-]+)$/)?.[1];
  const project = projects.find((item) => item.slug === slug);
  const isMissing = Boolean(slug) && !project;

  const title = project
    ? `${project.title} | Connor Swislow`
    : isMissing
      ? "Page not found | Connor Swislow"
      : "Connor Swislow | Enterprise IT";

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    const section = takePendingSection();

    if (section) {
      revealSection(section);
    } else if (previousRoute.current !== route) {
      window.scrollTo(0, 0);
      document.getElementById("content")?.focus({ preventScroll: true });
    }

    previousRoute.current = route;
  }, [route]);

  return (
    <ErrorBoundary fallback={routeFallback} name="Route" resetKey={route}>
      {project ? (
        <ProjectPage key={project.slug} project={project} />
      ) : isMissing ? (
        <NotFoundPage />
      ) : (
        <HomePage />
      )}
    </ErrorBoundary>
  );
}

export default App;
