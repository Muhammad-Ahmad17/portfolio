import { Avatar, FeedPostCard } from "@/components/site/FeedPostCard";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHeader } from "@/components/site/PageHeader";
import { feed } from "@/data/feed";
import { person } from "@/data/person";
import { profile } from "@/data/profile";
import { usePageTitle } from "@/hooks/usePageTitle";
import { FullScreenReveal } from "@/motion/FullScreenReveal";
import { Rise } from "@/motion/Rise";

export default function Feed() {
  usePageTitle("Feed — Muhammad Ahmad");

  return (
    <>
      <FullScreenReveal>
        <PageHeader
          index="06"
          label="Feed"
          title="The feed"
          lede="I don't post on LinkedIn, so my projects live here instead. Scroll, read the hook, tap see more. Each one says what it does, why I built it, and how it works."
        />
      </FullScreenReveal>

      <div className="px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-14">
        <div className="mx-auto grid max-w-[1000px] gap-8 lg:grid-cols-[17rem_minmax(0,40rem)] lg:justify-center lg:gap-10">
          <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <div className="border border-regal/30 bg-chiffon-light">
              <div className="h-14 bg-regal" aria-hidden="true" />
              <div className="-mt-8 px-5 pb-5">
                <Avatar className="h-16 w-16 border-4 border-chiffon-light text-2xl" />
                <p className="mt-3 font-serif text-2xl leading-tight">{person.name}</p>
                <p className="mt-1 text-sm leading-snug opacity-75">{profile.role} · {person.location}</p>
                <p className="mt-3 border-t border-regal/15 pt-3 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-redmark">
                  Open to internships and junior cloud / DevOps roles
                </p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <a className="inline-flex min-h-11 items-center hover:text-redmark" href={person.social.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a className="inline-flex min-h-11 items-center hover:text-redmark" href={person.resume} download>
                    Resume
                  </a>
                </p>
              </div>
            </div>
          </aside>

          <section aria-label="Project posts" className="min-w-0">
            <ol className="flex flex-col gap-8">
              {feed.map((post) => (
                <li key={post.slug}>
                  <Rise>
                    <FeedPostCard post={post} />
                  </Rise>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">
              You've reached the end. More soon.
            </p>
          </section>
        </div>
      </div>

      <CtaBand title="Want to talk about any of these?" />
    </>
  );
}
