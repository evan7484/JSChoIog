import { notion, withNotionRetry } from "@/lib/notion/client";
import {
  clientIp,
  isBot,
  isMissingPage,
  isPublishedPost,
  isRateLimited,
  isSameOrigin,
} from "@/lib/notion/post-guards";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// 같은 사람이 한 글에 1분 동안 보낼 수 있는 좋아요·취소 요청 수 — 정상적인 토글은 넉넉히 허용
const LIKE_LIMIT_PER_MINUTE = 6;

type Context = { params: Promise<{ id: string }> };

/** 좋아요 +1(POST) / -1(DELETE) 공통 처리 */
async function changeLikes(request: NextRequest, context: Context, delta: 1 | -1) {
  const { id } = await context.params;

  if (!id) {
    return Response.json({ error: "Post ID is required" }, { status: 400 });
  }

  // 다른 사이트나 Origin 없는 스크립트에서 온 호출, 봇은 받지 않는다
  if (!isSameOrigin(request) || isBot(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  if (isRateLimited(`like:${clientIp(request)}:${id}`, LIKE_LIMIT_PER_MINUTE)) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  try {
    const page = await withNotionRetry(`pages.retrieve(${id})`, () =>
      notion.pages.retrieve({ page_id: id })
    );

    // 공개된 블로그 글만 — 미공개 글이나 프로젝트 DB 페이지의 숫자는 건드리지 않는다
    if (!isPublishedPost(page)) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const current = (page as any).properties.Likes?.number || 0;
    // 0 아래로는 내려가지 않게
    const likes = Math.max(0, current + delta);

    await withNotionRetry(`pages.update(${id}) likes`, () =>
      notion.pages.update({
        page_id: id,
        properties: { Likes: { number: likes } },
      })
    );

    return Response.json({ success: true, likes });
  } catch (error) {
    if (isMissingPage(error)) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    // 내부 오류 메시지는 로그에만 — 응답에 실으면 Notion 쪽 정보가 노출된다
    console.error("Error updating likes:", error);
    return Response.json({ error: "Failed to update likes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest, context: Context) {
  return changeLikes(request, context, 1);
}

export async function DELETE(request: NextRequest, context: Context) {
  return changeLikes(request, context, -1);
}
