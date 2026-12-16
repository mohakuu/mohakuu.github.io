import { Suspense } from "react";

import type { Metadata } from "next";
import { getAllPosts } from "@/features/blog/api/get-posts";
import PostCard from "@/features/blog/components/PostCard";
import SearchResults, {
  type SearchEntry,
} from "@/features/blog/components/SearchResults";

export const metadata: Metadata = {
  title: "検索",
  robots: { index: false },
};

export default function SearchPage() {
  const entries: SearchEntry[] = getAllPosts().map((post) => ({
    slug: post.slug,
    text: [post.title, post.description, post.tags.join(" "), post.body]
      .join("\n")
      .toLowerCase(),
    card: <PostCard key={post.slug} post={post} />,
  }));

  return (
    <Suspense>
      <SearchResults entries={entries} />
    </Suspense>
  );
}
