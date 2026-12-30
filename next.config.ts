import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // graphql`...` 태그를 relay-compiler가 만든 __generated__ 파일 참조로 바꾼다
  compiler: {
    relay: {
      src: "./",
      artifactDirectory: "./__generated__",
      language: "typescript",
    },
  },
  images: {
    // 커버 이미지는 Notion CMS에서 임의 호스트(S3 서명 URL, 외부 링크)로 오므로 전체 허용
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
