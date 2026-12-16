import { notFound } from "next/navigation";

import type { Metadata } from "next";
import { getAllPosts, paginate } from "@/features/blog/api/get-posts";
import BlogIndex from "@/features/blog/components/BlogIndex";

type Props = {
  params: Promise<{ current: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  const { totalPages } = paginate(getAllPosts(), 1);
  // 1 ページ目は /blog なので 2 ページ目から
  const params = Array.from({ length: totalPages - 1 }, (_, i) => ({
    current: String(i + 2),
  }));
  // NOTE: output: "export" は空配列だとビルドエラーになるため、記事が 1 ページに収まるときは
  // ダミーを 1 つ返す（ページ本体で notFound() になる）。
  return params.length > 0 ? params : [{ current: "_" }];
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { current } = await props.params;
  return {
    title: `Blog（${current}ページ目）`,
    alternates: { canonical: `/blog/p/${current}` },
  };
}

export default async function Page(props: Props) {
  const { current } = await props.params;
  const page = Number.parseInt(current, 10);
  if (!Number.isInteger(page) || page < 2) notFound();
  return <BlogIndex page={page} />;
}
