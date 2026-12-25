import { useEffect, useState } from "react";
import { loadBlogPosts, type BlogPost } from "@/lib/blog";

export function useNotes() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);

  useEffect(() => {
    let active = true;
    loadBlogPosts().then((next) => {
      if (active) setPosts(next);
    });
    return () => {
      active = false;
    };
  }, []);

  return posts;
}
