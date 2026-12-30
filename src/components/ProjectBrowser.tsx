import { useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { projects } from "../server/portfolioData";
import { DemoVideo } from "./DemoVideo";
import { ExternalLink } from "./ExternalLink";
import { RouteLink } from "./RouteLink";

export function ProjectBrowser() {
  const isNarrow = useMediaQuery("(max-width: 760px)");
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selected =
    projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  if (isNarrow) {
    return (
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <RouteLink to={`/projects/${project.slug}`}>
              <strong>{project.title}</strong>
              <span>{project.tagline}</span>
            </RouteLink>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="browser">
      <ul aria-label="Projects" className="browser-list">
        {projects.map((project) => (
          <li key={project.slug}>
            <button
              aria-pressed={project.slug === selected.slug}
              onClick={() => setSelectedSlug(project.slug)}
              type="button"
            >
              <span>{project.title}</span>
              <span className="browser-years">{project.timeline}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="browser-preview">
        <h3>{selected.title}</h3>
        {selected.demo && (
          <DemoVideo demo={selected.demo} key={selected.slug} />
        )}
        <p className="tagline">{selected.tagline}</p>
        <p>{selected.summary}</p>
        <p className="muted">Built with {selected.stack.slice(0, 4).join(", ")}</p>
        <div className="actions">
          <RouteLink
            className="btn btn-primary"
            to={`/projects/${selected.slug}`}
          >
            Open project
          </RouteLink>
          {selected.liveUrl && (
            <ExternalLink className="btn" href={selected.liveUrl}>
              Live site
            </ExternalLink>
          )}
          {selected.videoUrl && (
            <ExternalLink className="btn" href={selected.videoUrl}>
              Demo video
            </ExternalLink>
          )}
          {selected.repoUrl && (
            <ExternalLink className="btn" href={selected.repoUrl}>
              Source
            </ExternalLink>
          )}
        </div>
      </div>
    </div>
  );
}
