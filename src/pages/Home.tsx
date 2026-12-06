import { ExtLink } from "@/components/ExtLink";
import { Shell } from "@/components/Shell";
import { offlineLiveUrls, portfolio, showPlaceholders, type PortfolioLink } from "@/data/portfolio";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useTheme } from "@/theme/useTheme";

function Links({ links }: { links: readonly PortfolioLink[] }) {
  if (links.length === 0) return null;
  return (
    <p className="links">
      {links.map((link) => (
        <ExtLink key={link.href} href={link.href}>
          {link.label}
        </ExtLink>
      ))}
    </p>
  );
}

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  usePageTitle(`${portfolio.name} — résumé`);
  const { theme, toggle } = useTheme();

  return (
    <Shell>
      <header className="resume-head">
        <img
          className="portrait"
          src="/images/ahmad-avatar-300.webp"
          srcSet="/images/ahmad-avatar-300.webp 1x, /images/ahmad-avatar-600.webp 2x"
          width={144}
          height={144}
          alt="Muhammad Ahmad"
        />
        <div className="identity">
          <h1>{portfolio.name}</h1>
          <p className="title">
            <span>{portfolio.title}</span>
            <span>{portfolio.focus}</span>
          </p>
          <p className="loc">
            <span>{portfolio.location}</span>
            <span>{portfolio.seeking}</span>
          </p>
        </div>
        <div className="head-actions">
          <button type="button" className="theme no-print" onClick={toggle} aria-pressed={theme === "dark"}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <a className="download" href={portfolio.resumePdf}>
            Download résumé
          </a>
          <a className="quiet" href={portfolio.generalPdf}>
            General résumé
          </a>
        </div>
        <ul className="contacts" id="contact">
          {portfolio.contacts.map((item) => (
            <li key={item.href}>
              <ExtLink href={item.href}>{item.label}</ExtLink>
            </li>
          ))}
        </ul>
      </header>

      <section id="summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading">Summary</h2>
        <p>{portfolio.summary}</p>
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <article className="item">
          <header className="item-head">
            <div>
              <h3>{portfolio.experience.title}</h3>
              <p className="org">
                <ExtLink href={portfolio.experience.companyUrl}>{portfolio.experience.company}</ExtLink>
                <span aria-hidden="true"> · </span>
                {portfolio.experience.place}
              </p>
            </div>
            <p className="when">{portfolio.experience.period}</p>
          </header>
          <ul className="points">
            {portfolio.experience.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Links links={[portfolio.experience.log]} />
        </article>
      </section>

      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        {portfolio.projects.map((project) => (
          <article className="item" key={project.title}>
            <h3>{project.title}</h3>
            <p className="org">{project.context}</p>
            <ul className="points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Chips items={project.tags} />
            <Links links={project.links} />
          </article>
        ))}
        {showPlaceholders ? (
          <div className="todo">
            <p>
              <strong>TODO:</strong> These recorded live URLs responded 404 when checked, so they are not linked above.
              Link them again if the demos are back up.
            </p>
            <ul>
              {offlineLiveUrls.map((url) => (
                <li key={url}>
                  <ExtLink href={url}>{url}</ExtLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        {portfolio.education.map((item) => (
          <article className="item" key={item.title}>
            <header className="item-head">
              <div>
                <h3>{item.title}</h3>
                <p className="org">{item.place}</p>
              </div>
              <p className="when">{item.period}</p>
            </header>
            <p className="detail">{item.meta}</p>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <div className="skill-list">
          {portfolio.skills.map((group) => (
            <div className="skill-row" key={group.label}>
              <h3>{group.label}</h3>
              <Chips items={group.items} />
            </div>
          ))}
        </div>
        {showPlaceholders ? (
          <p className="todo">
            <strong>TODO:</strong> C# and .NET are not documented anywhere in this repository. Add coursework, projects, or
            a familiarity note here if you want them listed.
          </p>
        ) : null}
      </section>

      {showPlaceholders ? (
        <section id="achievements" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading">Certifications</h2>
          <p className="todo">
            <strong>TODO:</strong> No certifications, awards, or extra test scores are recorded in this repository. Add the
            name, issuer, and date for each one you want listed.
          </p>
        </section>
      ) : null}
    </Shell>
  );
}
