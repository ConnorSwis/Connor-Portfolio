import { Desktop } from "../components/Desktop";
import { ExternalLink } from "../components/ExternalLink";
import { Guestbook } from "../components/Guestbook";
import { Portrait } from "../components/Portrait";
import { ProjectBrowser } from "../components/ProjectBrowser";
import { RouteLink } from "../components/RouteLink";
import { Window } from "../components/Window";
import { goToSection } from "../lib/sectionNavigation";
import { education, timeline } from "../server/portfolioData";

const email = "mailto:connorswislow@gmail.com";
const linkedIn = "https://www.linkedin.com/in/connor-swislow";
const gitHub = "https://github.com/ConnorSwis";
const instagram = "https://www.instagram.com/connorswis/";

const workAreas = [
  {
    title: "Identity and Microsoft 365",
    description:
      "Making sure people have the right accounts, the right access, and working email and collaboration tools.",
  },
  {
    title: "Networking and security",
    description:
      "Keeping sites and users connected, and keeping the wrong traffic and the wrong people out.",
    link: {
      label:
        "At home: Cloudflare, a reverse proxy and a mesh VPN in my home lab",
      to: "/projects/home-lab-platform",
    },
  },
  {
    title: "Servers, cloud and automation",
    description:
      "Running the systems other systems depend on, and scripting the work that shouldn't be done by hand twice.",
    link: {
      label: "At home: Docker services on a Raspberry Pi",
      to: "/projects/home-lab-platform",
    },
  },
];

const newestFirst = [...timeline].reverse();

export function HomePage() {
  return (
    <Desktop>
      <Window id="about" title="About Connor" titleAs="span">
        <div className="about">
          <Portrait />
          <div>
            <h1>Connor Swislow</h1>
            <p>
              I work in enterprise IT. My days cover identity and Microsoft
              365, networking and security, and the servers, cloud services and
              automation behind them.
            </p>
            <p>
              I'm also finishing a computer science degree at Georgia State, and
              I run a home lab that hosts several of the projects below.
            </p>
            <div className="actions">
              <button
                className="btn btn-primary"
                onClick={() => goToSection("work")}
                type="button"
              >
                See my work
              </button>
              <a className="btn" href={email}>
                Email me
              </a>
              <ExternalLink className="btn" href={linkedIn}>
                LinkedIn
              </ExternalLink>
              <ExternalLink className="btn" href={gitHub}>
                GitHub
              </ExternalLink>
            </div>
            <dl className="facts">
              <dt>Role</dt>
              <dd>Enterprise IT</dd>
              <dt>Studying</dt>
              <dd>B.S. Computer Science, Georgia State</dd>
              <dt>Based in</dt>
              <dd>Atlanta, Georgia</dd>
            </dl>
          </div>
        </div>
      </Window>

      <Window id="work" title="Work" titleAs="span">
        <h2>Enterprise IT</h2>
        {workAreas.map((area) => (
          <div className="row" key={area.title}>
            <h3>{area.title}</h3>
            <div>
              <p>{area.description}</p>
              {area.link && (
                <p>
                  <RouteLink className="inline-link" to={area.link.to}>
                    {area.link.label}
                  </RouteLink>
                </p>
              )}
            </div>
          </div>
        ))}
      </Window>

      <Window className="window-flush" id="projects" title="Projects">
        <ProjectBrowser />
      </Window>

      <Window id="timeline" title="Timeline">
        <ol className="timeline">
          {newestFirst.map((entry) => {
            const heading = (
              <>
                <span className="timeline-period">{entry.period}</span>
                <h3>{entry.title}</h3>
                <span className="timeline-context">{entry.context}</span>
              </>
            );

            return (
              <li key={`${entry.period}-${entry.title}`}>
                {entry.timeline ? (
                  <details>
                    <summary className="timeline-head">{heading}</summary>
                    <dl className="skills">
                      {entry.timeline.map((skill) => (
                        <div key={skill.skill}>
                          <dt>{skill.skill}</dt>
                          <dd>{skill.learnedBy}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                ) : (
                  <div className="timeline-head">{heading}</div>
                )}
              </li>
            );
          })}
        </ol>
      </Window>

      <Window id="education" title="Education">
        {education.map((entry) => (
          <div className="row" key={entry.school}>
            <div>
              <h3>{entry.school}</h3>
              <p className="muted">
                {entry.period}
                {entry.location && <br />}
                {entry.location}
              </p>
            </div>
            <div>
              <p>
                <strong>{entry.program}</strong>
              </p>
              <p>{entry.details}</p>
            </div>
          </div>
        ))}
      </Window>

      <Window id="guestbook" title="Guestbook">
        <Guestbook />
      </Window>

      <Window id="contact" title="Contact">
        <p>Email is the best way to reach me.</p>
        <div className="actions">
          <a className="btn btn-primary" href={email}>
            connorswislow@gmail.com
          </a>
          <ExternalLink className="btn" href={linkedIn}>
            LinkedIn
          </ExternalLink>
          <ExternalLink className="btn" href={gitHub}>
            GitHub
          </ExternalLink>
          <ExternalLink className="btn" href={instagram}>
            Instagram
          </ExternalLink>
        </div>
      </Window>
    </Desktop>
  );
}
