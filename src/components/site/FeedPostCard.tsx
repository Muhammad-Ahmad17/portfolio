import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectArt } from "@/art/ProjectArt";
import type { FeedMedia, FeedPost } from "@/data/feed";
import { person } from "@/data/person";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";

export function Avatar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex shrink-0 items-center justify-center bg-regal font-serif text-chiffon", className)}
    >
      MA
    </span>
  );
}

export function FeedPostCard({ post }: { post: FeedPost }) {
  const [hook, ...rest] = post.paragraphs;
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const url = `${window.location.origin}/feed#${post.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = post.slug;
    }
  };

  return (
    <article
      id={post.slug}
      className="scroll-mt-24 border border-regal/30 bg-chiffon-light shadow-[6px_6px_0_0_rgb(var(--c-regal)/0.9)]"
    >
      <header className="flex items-start gap-3 p-4 sm:p-5">
        <Avatar className="h-12 w-12 text-xl" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium leading-tight">{person.name}</p>
          <p className="truncate text-[13px] leading-snug opacity-65">Software Engineer · Lahore</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] opacity-55">{formatDate(post.date)}</p>
        </div>
      </header>

      <div className="px-4 pb-4 text-[15px] leading-relaxed sm:px-5">
        <p>
          {hook}
          {!expanded && rest.length > 0 && (
            <>
              {" "}
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="font-medium text-redmark hover:underline"
                aria-expanded={false}
              >
                …see more
              </button>
            </>
          )}
        </p>
        {expanded && rest.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
        <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] text-redmark">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      </div>

      <Media media={post.media} />

      <footer className="flex flex-wrap items-center gap-x-1 gap-y-1 border-t border-regal/20 px-2 py-1.5 sm:px-3">
        {post.links.map((link) => (
          <FeedAction key={link.label} href={link.href}>
            {link.label}
          </FeedAction>
        ))}
        <button
          type="button"
          onClick={copyLink}
          className="ml-auto min-h-11 px-3 font-mono text-[11px] uppercase tracking-[0.16em] opacity-70 hover:text-redmark hover:opacity-100"
        >
          {copied ? "Link copied" : "Copy link"}
        </button>
      </footer>
    </article>
  );
}

function FeedAction({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    "inline-flex min-h-11 items-center px-3 font-mono text-[11px] uppercase tracking-[0.16em] hover:text-redmark";

  if (href.startsWith("/") && !/\.(webm|mp4)$/.test(href)) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children} ↗
    </a>
  );
}

function Media({ media }: { media: FeedMedia }) {
  if (media.kind === "video") {
    return (
      <figure className="border-t border-regal/20 bg-regal-deep">
        <video
          className="aspect-video w-full bg-regal-deep"
          controls
          playsInline
          preload="metadata"
          aria-label={media.caption}
        >
          <source src={media.src} type={media.type} />
        </video>
        <figcaption className="bg-chiffon-light px-4 py-2 text-[13px] text-regal/70 sm:px-5">{media.caption}</figcaption>
      </figure>
    );
  }
  return <Carousel media={media} />;
}

function Carousel({ media }: { media: Extract<FeedMedia, { kind: "slides" }> }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const total = media.slides.length + 1;

  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(total - 1, next));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="relative border-t border-regal/20 bg-chiffon-warm" role="group" aria-roledescription="carousel" aria-label="Project slides">
      <ul
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <li className="w-full shrink-0 snap-center p-4 sm:p-5" aria-label={`Slide 1 of ${total}`}>
          <div className="mx-auto aspect-[4/3] w-full max-w-md border border-regal/20 bg-chiffon/60 p-3">
            <ProjectArt kind={media.art} />
          </div>
        </li>
        {media.slides.map((slide, i) => (
          <li
            key={slide.title}
            className="flex w-full shrink-0 snap-center items-center p-4 sm:p-5"
            aria-label={`Slide ${i + 2} of ${total}`}
          >
            <div className="flex aspect-[4/3] w-full flex-col justify-center border border-regal/20 bg-chiffon-light p-6 sm:px-10">
              <p className="font-serif text-[clamp(1.8rem,6vw,2.4rem)] leading-none text-redmark">{slide.title}</p>
              <p className="mt-4 text-[15px] leading-relaxed">{slide.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => go(index - 1)}
        disabled={index === 0}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center border border-regal/40 bg-chiffon-light text-lg disabled:opacity-0 sm:flex"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        disabled={index === total - 1}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center border border-regal/40 bg-chiffon-light text-lg disabled:opacity-0 sm:flex"
      >
        →
      </button>

      <p className="flex items-center justify-center gap-2 pb-3" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("h-1.5 w-1.5", i === index ? "bg-redmark" : "bg-regal/30")} />
        ))}
        <span className="ml-2 font-mono text-[10px] tracking-[0.14em] opacity-60">
          {index + 1}/{total}
        </span>
      </p>
    </div>
  );
}
