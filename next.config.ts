import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: GitHub Pages（mohakuu.github.io）で配信するため、静的 HTML として out/ に書き出す。
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
