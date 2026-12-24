// GitHub GraphQL API 호출 — 서버에서만 쓴다.
// 토큰(GITHUB_READ_TOKEN)은 공개 저장소 읽기 전용으로 만들고, 브라우저로 나가는 코드에서는 이 파일을 불러오지 않는다.

// 테스트에서 가짜 서버로 바꿔 끼울 수 있게 주소만 환경변수로 열어 둔다
const GITHUB_GRAPHQL_URL = process.env.GITHUB_GRAPHQL_URL ?? "https://api.github.com/graphql";

export function isGithubConfigured(): boolean {
  return !!process.env.GITHUB_READ_TOKEN;
}

interface GithubGraphqlOptions {
  /** 초 단위. 주면 같은 요청을 그동안 다시 보내지 않는다(Next 데이터 캐시) */
  revalidate?: number;
}

export async function githubGraphql(
  text: string,
  variables: Record<string, unknown>,
  { revalidate }: GithubGraphqlOptions = {}
): Promise<{ data: Record<string, unknown> }> {
  const token = process.env.GITHUB_READ_TOKEN;
  if (!token) throw new Error("GITHUB_READ_TOKEN is not set");

  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: text, variables }),
    ...(revalidate ? { next: { revalidate } } : { cache: "no-store" as const }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL responded ${response.status}`);
  }

  const json = await response.json();

  // GraphQL은 실패해도 200을 주고 errors에 이유를 담는다
  if (Array.isArray(json.errors) && json.errors.length > 0) {
    throw new Error(`GitHub GraphQL error: ${json.errors[0]?.message ?? "unknown"}`);
  }
  if (!json.data) {
    throw new Error("GitHub GraphQL returned no data");
  }
  return json;
}
