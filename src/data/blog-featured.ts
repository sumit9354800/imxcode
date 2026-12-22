import { blogPosts } from "./blog";

/** The article marked as featured in Admin › Blog, else the newest */
export function getFeaturedBlogPost() {
  return blogPosts.find((post) => post.featured) ?? blogPosts[0];
}
