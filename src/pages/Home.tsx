import { ExtLink } from "@/components/ExtLink";
import { NotesList } from "@/components/NotesList";
import { Shell } from "@/components/Shell";
import { offlineLiveUrls, portfolio } from "@/data/portfolio";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Home() {
  usePageTitle(`${portfolio.name} — junior software engineer`);

  return (
    <Shell>
      <header className="intro">
        <h1>{portfolio.name}</h1>
        <p className="role">
          <span>{portfolio.roleLine}</span>
          <span className="place">{portfolio.location}</span>
        </p>
        <p>{portfolio.bio}</p>
        <ul className="contacts" id="contact">
          {portfolio.contacts.map((item) => (
            <li key={item.label}>
              <ExtLink href={item.href}>{item.label}</ExtLink>
            </li>
          ))}
        </ul>
        <p className="todo">
          <strong>TODO:</strong> No photo is stored in this repository. Add a headshot here when you have one.
        </p>
      </header>

      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        {portfolio.education.map((item) => (
          <article className="entry" key={item.title}>
            <h3>{item.title}</h3>
            <p className="meta">
              {item.place} · {item.period}
            </p>
            <p className="meta">{item.meta}</p>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section id="skills" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Skills</h2>
        <dl className="skills">
          {portfolio.skills.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.text}</dd>
            </div>
          ))}
        </dl>
        <p className="todo">
          <strong>TODO:</strong> C# and .NET are not documented anywhere in this repository. Add coursework, projects, or
          a familiarity note here if you want them listed.
        </p>
      </section>

      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        {portfolio.projects.map((project) => (
          <article className="entry" key={project.title}>
            <h3>{project.title}</h3>
            <p className="meta">{project.context}</p>
            <p>{project.summary}</p>
            <p className="tags">{project.tags.join(" · ")}</p>
            {project.links.length > 0 ? (
              <p className="links">
                {project.links.map((link) => (
                  <ExtLink key={link.href} href={link.href}>
                    {link.label}
                  </ExtLink>
                ))}
              </p>
            ) : null}
          </article>
        ))}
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
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <article className="entry">
          <h3>{portfolio.experience.title}</h3>
          <p className="meta">
            <ExtLink href={portfolio.experience.companyUrl}>{portfolio.experience.company}</ExtLink>
            {" · "}
            {portfolio.experience.place}
            {" · "}
            {portfolio.experience.period}
          </p>
          <ul>
            {portfolio.experience.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="links">
            <ExtLink href={portfolio.experience.log}>Daily progress log</ExtLink>
          </p>
        </article>
      </section>

      <section id="notes" aria-labelledby="notes-heading">
        <h2 id="notes-heading">Notes</h2>
        <NotesList />
      </section>

      <section id="achievements" aria-labelledby="achievements-heading">
        <h2 id="achievements-heading">Achievements and certifications</h2>
        <p className="todo">
          <strong>TODO:</strong> No certifications, awards, or extra test scores are recorded in this repository. Add the
          name, issuer, and date for each one you want listed.
        </p>
      </section>
    </Shell>
  );
}
