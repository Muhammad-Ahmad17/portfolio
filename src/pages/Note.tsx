import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Shell } from "@/components/Shell";
import { usePageTitle } from "@/hooks/usePageTitle";
import { formatDate } from "@/lib/formatDate";
import { loadBlogPosts, type BlogPost } from "@/lib/blog";

function readingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function stripLeadingTitle(markdown: string) {
  return markdown.replace(/^\s*#\s+[^\n]+\n+/, "");
}

export default function Note() {
  const { slug = "" } = useParams();
  const [post, setPost] = useState<BlogPost | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    loadBlogPosts().then((posts) => {
      if (!active) return;
      setPost(posts.find((item) => item.slug === slug) ?? null);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  usePageTitle(post ? `${post.title} — Muhammad Ahmad` : "Notes — Muhammad Ahmad");

  return (
    <Shell>
      {post === undefined ? <p>Loading note…</p> : null}
      {post === null ? (
        <>
          <h1>This note is not here.</h1>
          <p>
            <Link to="/notes">Back to notes</Link>
          </p>
        </>
      ) : null}
      {post ? (
        <article>
          <p className="back">
            <Link to="/notes">Notes</Link>
          </p>
          <h1>{post.title}</h1>
          <p className="meta">
            {formatDate(post.date)} · {readingTime(post.content)} min read
            {post.tags.length > 0 ? ` · ${post.tags.join(" · ")}` : ""}
          </p>
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({ href, children }) => {
                  const external = !!href && /^https?:/i.test(href);
                  return (
                    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                      {children}
                    </a>
                  );
                },
              }}
            >
              {stripLeadingTitle(post.content)}
            </ReactMarkdown>
          </div>
        </article>
      ) : null}
    </Shell>
  );
}
