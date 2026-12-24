import GithubActivityQueryNode from "@/__generated__/GithubActivityQuery.graphql";
import type { GithubActivityPayload } from "./environment";
import { githubGraphql, isGithubConfigured } from "./graphql";

// About 페이지의 재검증 주기(1시간)와 맞춘다
const REVALIDATE_SECONDS = 3600;

/**
 * About 페이지의 GitHub 섹션에 필요한 데이터를 서버에서 미리 받는다.
 * 쿼리 문장은 relay-compiler가 컴포넌트의 fragment를 모아 만든 것을 그대로 쓴다.
 * 토큰이 없거나 GitHub가 실패하면 null — 섹션만 빠지고 페이지는 뜬다.
 */
export async function loadGithubActivity(): Promise<GithubActivityPayload | null> {
  if (!isGithubConfigured()) return null;

  const text = GithubActivityQueryNode.params.text;
  if (!text) return null;

  try {
    const { data } = await githubGraphql(text, {}, { revalidate: REVALIDATE_SECONDS });
    return data;
  } catch (error) {
    console.error("Failed to fetch GitHub activity:", error);
    return null;
  }
}
