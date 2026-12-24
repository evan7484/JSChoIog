import PaginationQueryNode from "@/__generated__/RecentPullRequestsPaginationQuery.graphql";
import { githubGraphql, isGithubConfigured } from "@/lib/github/graphql";
import { clientIp, isBot, isRateLimited, isSameOrigin } from "@/lib/notion/post-guards";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// "더 보기"를 누를 때마다 한 번 — 한 사람이 1분에 보낼 수 있는 횟수
const LIMIT_PER_MINUTE = 20;
const MAX_COUNT = 20;
// GitHub 커서는 base64 문자열이다. 그 밖의 글자가 섞인 값은 받지 않는다
const CURSOR_PATTERN = /^[A-Za-z0-9+/=_:-]{1,200}$/;

/**
 * PR 목록의 다음 쪽을 GitHub에서 받아 준다.
 * 브라우저는 개수와 커서만 보낸다. 실행할 쿼리 문장은 서버가 가진 것을 쓰고 토큰도 서버에만 있다.
 * 그래서 이 주소로는 정해 둔 쿼리 하나만 실행된다.
 */
export async function POST(request: NextRequest) {
  if (!isSameOrigin(request) || isBot(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  if (isRateLimited(`github-pulls:${clientIp(request)}`, LIMIT_PER_MINUTE)) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const body = await request.json().catch(() => null);
  const count = body?.count;
  const cursor = body?.cursor;

  const validCount = Number.isInteger(count) && count >= 1 && count <= MAX_COUNT;
  const validCursor = typeof cursor === "string" && CURSOR_PATTERN.test(cursor);
  if (!validCount || !validCursor) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const text = PaginationQueryNode.params.text;
  if (!isGithubConfigured() || !text) {
    return Response.json({ error: "Not available" }, { status: 503 });
  }

  try {
    const json = await githubGraphql(text, { count, cursor });
    return Response.json(json);
  } catch (error) {
    // 내부 오류 메시지는 로그에만 남긴다
    console.error("Failed to fetch next pull requests:", error);
    return Response.json({ error: "Failed to fetch" }, { status: 502 });
  }
}
