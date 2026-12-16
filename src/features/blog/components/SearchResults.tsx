"use client";

import { useSearchParams } from "next/navigation";

import type { ReactNode } from "react";
import EmptyState from "@/components/common/EmptyState";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import SearchField from "@/components/common/SearchField";

export type SearchEntry = {
  slug: string;
  /** 検索対象（タイトル・説明・タグ・本文）を小文字にしたもの */
  text: string;
  card: ReactNode;
};

type Props = {
  entries: SearchEntry[];
};

// NOTE: GitHub Pages は静的配信のみなので、検索はブラウザ側で ?q= を読んで絞り込む。
export default function SearchResults({ entries }: Props) {
  const q = useSearchParams().get("q")?.trim() ?? "";
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits =
    words.length === 0
      ? []
      : entries.filter((e) => words.every((w) => e.text.includes(w)));

  return (
    <>
      <HeroSection
        eyebrow="Search"
        title={q ? `「${q}」の検索結果` : "記事を検索"}
        description={q ? `${hits.length} 件見つかりました` : undefined}
      >
        <div className="max-w-md">
          <SearchField key={q} defaultValue={q} />
        </div>
      </HeroSection>
      <PageSection>
        {q &&
          (hits.length === 0 ? (
            <EmptyState message="該当する記事が見つかりませんでした。" />
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {hits.map((e) => e.card)}
            </ul>
          ))}
      </PageSection>
    </>
  );
}
