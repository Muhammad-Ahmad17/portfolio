import { ExtLink } from "@/components/ExtLink";
import { showToast } from "@/lib/toast";
import { Icon, type IconName } from "@/components/Icon";
import { Shell } from "@/components/Shell";
import { feed } from "@/data/feed";
import { Link } from "react-router-dom";
import { offlineLiveUrls, portfolio, showPlaceholders, type PortfolioLink } from "@/data/portfolio";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/formatDate";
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

function anchorProps(href: string) {
  return /^https?:/i.test(href) ? { target: "_blank" as const, rel: "noreferrer" } : {};
}

function primaryLink(links: readonly PortfolioLink[]) {
  const order = ["Live", "Visit the site", "Demo", "Source", "Daily progress log"];
  for (const label of order) {
    const found = links.find((link) => link.label === label);
    if (found) return found;
  }
  return links[0];
}

function Row({
  href,
  index,
  children,
}: {
  href?: string;
  index: number;
  children: ReactNode;
}) {
  return (
    <article className="item" style={{ ["--i" as string]: index }}>
      {href ? <a className="stretch" href={href} tabIndex={-1} aria-hidden="true" {...anchorProps(href)} /> : null}
      {children}
      {href ? <span className="arrow" aria-hidden="true" /> : null}
    </article>
  );
}

function Heading({ id, icon, children }: { id: string; icon: IconName; children: ReactNode }) {
  return (
    <h2 id={id}>
      <Icon name={icon} />
      {children}
    </h2>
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
  const { theme, toggle, accent, setAccent } = useTheme();

  return (
    <Shell>
      <header className="resume-head reveal">
        <div className="portrait-frame">
          <img
            className="portrait"
            src="/images/ahmad-avatar-300.webp"
            srcSet="/images/ahmad-avatar-300.webp 1x, /images/ahmad-avatar-600.webp 2x"
            width={144}
            height={144}
            alt="Muhammad Ahmad"
          />
        </div>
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
          <div className="accents no-print" role="group" aria-label="Accent colour">
            {(["red", "green"] as const).map((name) => (
              <button key={name} type="button" data-accent={name} aria-pressed={accent === name} onClick={() => setAccent(name)}>
                {name === "red" ? "Red" : "Green"}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="theme no-print"
            onClick={(event) => toggle({ clientX: event.clientX, clientY: event.clientY })}
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <a className="download" href={portfolio.resumePdf}>
            Download résumé
          </a>
        </div>
        <ul className="contacts" id="contact">
          {portfolio.contacts.map((item) => (
            <li key={item.href}>
              <ExtLink href={item.href}>{item.label}</ExtLink>
              {item.href.startsWith("mailto:") ? (
                <button
                  type="button"
                  className="copy no-print"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(portfolio.email);
                      showToast("Email copied");
                    } catch {
                      showToast("Could not copy email");
                    }
                  }}
                >
                  Copy
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </header>

      <section id="summary" className="reveal" aria-labelledby="summary-heading">
        <Heading id="summary-heading" icon="user">Summary</Heading>
        <p>{portfolio.summary}</p>
      </section>

      <section id="experience" className="reveal stack" aria-labelledby="experience-heading">
        <Heading id="experience-heading" icon="briefcase">Experience</Heading>
        <Row href={portfolio.experience.log.href} index={0}>
          <header className="item-head">
            <div>
              <h3>
                <a href={portfolio.experience.log.href} {...anchorProps(portfolio.experience.log.href)}>
                  {portfolio.experience.title}
                </a>
              </h3>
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
        </Row>
      </section>

      <section id="projects" className="reveal stack" aria-labelledby="projects-heading">
        <Heading id="projects-heading" icon="layers">Projects</Heading>
        {portfolio.projects.map((project, index) => {
          const main = primaryLink(project.links);
          return (
            <Row key={project.title} href={main?.href} index={index}>
              <h3>
                {main ? (
                  <a href={main.href} {...anchorProps(main.href)}>
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="org">{project.context}</p>
              <ul className="points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={project.tags} />
              <Links links={project.links} />
            </Row>
          );
        })}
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

      <section id="latest" className="reveal" aria-labelledby="latest-heading">
        <Heading id="latest-heading" icon="feed">
          From the feed
        </Heading>
        <article className="item teaser">
          <Link className="stretch" to={`/feed#${feed[0].slug}`} tabIndex={-1} aria-hidden="true" />
          <p className="when">{formatDate(feed[0].date)}</p>
          <p>{feed[0].paragraphs[0]}</p>
          <Chips items={feed[0].tags.slice(0, 5)} />
          <p className="links">
            <Link to="/feed">
              Read the feed <Icon name="arrow" className="icon inline" />
            </Link>
          </p>
        </article>
      </section>

      <section id="education" className="reveal" aria-labelledby="education-heading">
        <Heading id="education-heading" icon="cap">Education</Heading>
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

      <section id="skills" className="reveal" aria-labelledby="skills-heading">
        <Heading id="skills-heading" icon="terminal">Skills</Heading>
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
