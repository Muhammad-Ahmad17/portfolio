import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { FeedMedia, FeedPost } from "@/data/feed";
import { portfolio } from "@/data/portfolio";
import { formatDate } from "@/lib/formatDate";
import { showToast } from "@/lib/toast";

const isFile = (href: string) => /\.(webm|mp4)$/.test(href);

export function FeedPostCard({ post }: { post: FeedPost }) {
  const [hook, ...rest] = post.paragraphs;
  const [expanded, setExpanded] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/feed#${post.slug}`);
      showToast("Link copied");
    } catch {
      showToast("Could not copy link");
    }
  };

  return (
    <article id={post.slug} className="post">
      <header className="post-head">
        <span className="avatar" aria-hidden="true">
          MA
        </span>
        <div>
          <p className="post-name">{portfolio.name}</p>
          <p className="post-sub">
            {portfolio.title} · {formatDate(post.date)}
          </p>
        </div>
      </header>

      <div className="post-body">
        <p>
          {hook}
          {!expanded && rest.length > 0 ? (
            <>
              {" "}
              <button type="button" className="more" onClick={() => setExpanded(true)}>
                …see more
              </button>
            </>
          ) : null}
        </p>
        {expanded ? rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : null}
        <p className="hashtags">
          {post.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </p>
      </div>

      <Media media={post.media} />

      <footer className="post-actions">
        {post.links.map((link) =>
          link.href.startsWith("/") && !isFile(link.href) ? (
            <Link key={link.label} to={link.href}>
              {link.label}
            </Link>
          ) : (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ),
        )}
        <button type="button" onClick={copyLink}>
          Copy link
        </button>
      </footer>
    </article>
  );
}

function Media({ media }: { media: FeedMedia }) {
  if (media.kind === "video") {
    return (
      <figure className="post-media">
        <video controls playsInline preload="metadata" aria-label={media.caption}>
          <source src={media.src} type={media.type} />
        </video>
        <figcaption>{media.caption}</figcaption>
      </figure>
    );
  }
  return <Slides slides={media.slides} />;
}

function Slides({ slides }: { slides: Extract<FeedMedia, { kind: "slides" }>["slides"] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, next));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="slides" role="group" aria-roledescription="carousel" aria-label="Project slides">
      <ul
        ref={track}
        onScroll={() => {
          const el = track.current;
          if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {slides.map((slide, i) => (
          <li key={slide.title} aria-label={`Slide ${i + 1} of ${slides.length}`}>
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
          </li>
        ))}
      </ul>
      <div className="slides-bar">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
          ←
        </button>
        <span aria-hidden="true">
          {index + 1} / {slides.length}
        </span>
        <button type="button" onClick={() => go(index + 1)} disabled={index === slides.length - 1} aria-label="Next slide">
          →
        </button>
      </div>
    </div>
  );
}
