import { DemoVideo } from "../components/DemoVideo";
import { Desktop } from "../components/Desktop";
import { ExternalLink } from "../components/ExternalLink";
import { RouteLink } from "../components/RouteLink";
import { Window } from "../components/Window";
import { goToSection } from "../lib/sectionNavigation";
import { projects } from "../server/portfolioData";
import type { Project, ProjectExtendedContent } from "../types/portfolio";

function List({ items, ordered }: { items: string[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
}

function TechnicalDetails({ content }: { content: ProjectExtendedContent }) {
  return (
    <Window title="Technical details">
      {content.overview && (
        <>
          <h3>System overview</h3>
          <p>{content.overview}</p>
        </>
      )}
      {content.pipelineSummary && (
        <>
          <h3>Pipeline</h3>
          <List items={content.pipelineSummary} ordered />
        </>
      )}
      {content.architectureDiagram && (
        <>
          <h3>Architecture diagram</h3>
          <pre className="scroll-box" tabIndex={0}>
            {content.architectureDiagram}
          </pre>
        </>
      )}
      {content.componentGroups && (
        <>
          <h3>Components</h3>
          <div className="columns">
            {content.componentGroups.map((group) => (
              <div key={group.title}>
                <h4>{group.title}</h4>
                <List items={group.items} />
              </div>
            ))}
          </div>
        </>
      )}
      {content.flows && (
        <>
          <h3>End-to-end flows</h3>
          <div className="columns">
            {content.flows.map((flow) => (
              <div key={flow.title}>
                <h4>{flow.title}</h4>
                <List items={flow.steps} ordered />
              </div>
            ))}
          </div>
        </>
      )}
      {content.apiSurface && (
        <>
          <h3>Frontend API surface</h3>
          <div
            aria-label="API endpoints"
            className="scroll-box api"
            role="region"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">Endpoint</th>
                  <th scope="col">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {content.apiSurface.map((entry) => (
                  <tr key={entry.endpoint}>
                    <td>
                      <code>{entry.endpoint}</code>
                    </td>
                    <td>{entry.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {content.deploymentNotes && (
        <>
          <h3>Deployment notes</h3>
          <List items={content.deploymentNotes} />
        </>
      )}
    </Window>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <Desktop currentSection="projects">
      <Window title="Project" titleAs="span">
        <article className="project">
          <h1>{project.title}</h1>
          <p className="tagline">{project.tagline}</p>
          <p className="muted">
            {project.status}, {project.timeline}
          </p>
          <div className="actions">
            {project.liveUrl && (
              <ExternalLink className="btn btn-primary" href={project.liveUrl}>
                Live site
              </ExternalLink>
            )}
            {project.videoUrl && (
              <ExternalLink className="btn" href={project.videoUrl}>
                Demo video
              </ExternalLink>
            )}
            {project.repoUrl && (
              <ExternalLink className="btn" href={project.repoUrl}>
                Source
              </ExternalLink>
            )}
            <button
              className="btn"
              onClick={() => goToSection("projects")}
              type="button"
            >
              All projects
            </button>
          </div>

          {project.demo && <DemoVideo demo={project.demo} />}

          <h2>Summary</h2>
          <p>{project.summary}</p>
          <h2>Problem</h2>
          <p>{project.problem}</p>
          <h2>How it works</h2>
          <p>{project.architecture}</p>
          <h2>Stack</h2>
          <ul className="stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Highlights</h2>
          <List items={project.highlights} />
          <h2>Next steps</h2>
          <List items={project.nextSteps} />
        </article>
      </Window>

      {project.extendedContent && (
        <TechnicalDetails content={project.extendedContent} />
      )}

      <nav aria-label="More projects" className="pager">
        <RouteLink className="btn" to={`/projects/${previous.slug}`}>
          <span>Previous</span>
          {previous.title}
        </RouteLink>
        <RouteLink className="btn" to={`/projects/${next.slug}`}>
          <span>Next</span>
          {next.title}
        </RouteLink>
      </nav>
    </Desktop>
  );
}
