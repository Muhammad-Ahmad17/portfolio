import { FeedPostCard } from "@/components/FeedPostCard";
import { Shell } from "@/components/Shell";
import { feed } from "@/data/feed";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Feed() {
  usePageTitle("Feed — Muhammad Ahmad");

  return (
    <Shell>
      <h1>Feed</h1>
      <p className="loc">
        I don't post on LinkedIn, so my projects go here. Each post says what it does, why I built it, and how it works.
      </p>
      <ol className="feed">
        {feed.map((post) => (
          <li key={post.slug}>
            <FeedPostCard post={post} />
          </li>
        ))}
      </ol>
      <p className="feed-end">That's everything so far. More soon.</p>
    </Shell>
  );
}
