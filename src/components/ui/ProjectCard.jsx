import { GithubIcon, ExternalIcon } from "../icons/Icons";

/**
 * ProjectCard — visual card for a featured project.
 *
 * Links: `demo` (one URL, shown as "Live Demo") or `demos` (several, each
 * `{ label, href }`, e.g. one per app); `source` (one URL) or `sources`
 * (several, each `{ label, href }`).
 */
export function ProjectCard({ project }) {
  const { title, subtitle, description, tech, color, year, demo, demos, source, sources, image } = project;
  const demoLinks = demos ?? (demo ? [{ label: "Live Demo", href: demo }] : []);
  const sourceLinks = sources ?? (source ? [{ label: "Source", href: source }] : []);

  return (
    <article className="project-card">
      {image ? (
        <div className="card-visual card-visual--image">
          <img className="card-visual-img" src={image} alt={`${title} screenshot`} loading="lazy" />
        </div>
      ) : (
        <div className="card-visual">
          <div
            className="card-visual-bg"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${color}, transparent 70%)`,
            }}
          />
          <div
            className="card-visual-icon"
            style={{ borderColor: color, color: color }}
            aria-hidden="true"
          >
            {title[0]}
          </div>
        </div>
      )}
      <div className="card-body">
        <div className="card-meta">
          <span>{year}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <div className="card-subtitle">{subtitle}</div>
        <p className="card-description">{description}</p>
        <div className="card-tags">
          {tech.map((t) => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>
        <div className="card-links">
          {demoLinks.map(({ label, href }) => (
            <a key={href} href={href} className="card-link" target="_blank" rel="noopener noreferrer">
              {label} <ExternalIcon />
            </a>
          ))}
          {sourceLinks.map(({ label, href }) => (
            <a key={href} href={href} className="card-link" target="_blank" rel="noopener noreferrer">
              <GithubIcon /> {label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}