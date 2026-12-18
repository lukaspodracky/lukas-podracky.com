import rss from "@astrojs/rss";
import { getPosts } from "../lib/posts";
import { profile } from "../data/profile";

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${profile.name} — Blog`,
    description: "Notes on building apps and product work.",
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
    })),
  });
}
