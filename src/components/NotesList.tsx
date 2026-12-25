import { Link } from "react-router-dom";
import { formatDate } from "@/lib/formatDate";
import { useNotes } from "@/lib/useNotes";

export function NotesList() {
  const posts = useNotes();

  if (posts === null) {
    return <p>Loading notes…</p>;
  }

  if (posts.length === 0) {
    return <p>No notes yet.</p>;
  }

  return (
    <ul className="notes">
      {posts.map((post) => (
        <li key={post.slug}>
          <p className="meta">{formatDate(post.date)}</p>
          <h3>
            <Link to={`/notes/${post.slug}`}>{post.title}</Link>
          </h3>
          {post.excerpt ? <p>{post.excerpt}</p> : null}
        </li>
      ))}
    </ul>
  );
}
