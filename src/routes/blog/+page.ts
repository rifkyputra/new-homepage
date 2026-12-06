import type { PageLoad } from "./$types";
import { loadBlogPosts } from "$lib/blog";

export const load: PageLoad = async () => {
  const posts = await loadBlogPosts();
  return {
    posts: posts.map((p) => ({ slug: p.slug, metadata: p.metadata })),
  };
};
