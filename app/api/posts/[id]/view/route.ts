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

// 정상 방문은 클라이언트가 24시간에 한 번만 보내므로, 같은 IP·글에서 1분에 몇 번이면 충분하다
// (같은 와이파이를 쓰는 여러 사람을 고려해 1보다 넉넉히)
const VIEW_LIMIT_PER_MINUTE = 5;

/**
 * 조회수 +1. 같은 브라우저의 반복 집계는 클라이언트가 막는다(24시간에 한 번).
 * Notion에는 원자적 증가가 없어 읽고-쓰기 사이에 겹친 방문은 하나로 합쳐질 수 있다 —
 * 개인 블로그 규모에서는 감수한다.
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return Response.json({ error: "Post ID is required" }, { status: 400 });
  }

  // 봇·외부 사이트·스크립트 호출은 조용히 세지 않는다 — 실패로 보일 이유가 없다
  if (isBot(request) || !isSameOrigin(request)) {
    return Response.json({ counted: false }, { status: 202 });
  }

  if (isRateLimited(`view:${clientIp(request)}:${id}`, VIEW_LIMIT_PER_MINUTE)) {
    return Response.json({ counted: false }, { status: 202 });
  }

  try {
    const page = await withNotionRetry(`pages.retrieve(${id})`, () =>
      notion.pages.retrieve({ page_id: id })
    );

    if (!isPublishedPost(page)) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const views = ((page as any).properties.Views?.number || 0) + 1;

    await withNotionRetry(`pages.update(${id}) views`, () =>
      notion.pages.update({
        page_id: id,
        properties: { Views: { number: views } },
      })
    );

    return Response.json({ counted: true, views });
  } catch (error) {
    if (isMissingPage(error)) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    console.error("Error updating views:", error);
    return Response.json({ error: "Failed to update views" }, { status: 500 });
  }
}
