import { notion, withNotionRetry } from "@/lib/notion/client";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// 검색엔진·링크 미리보기·성능 측정 도구는 사람이 읽은 게 아니므로 세지 않는다
const BOT_UA =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|curl|wget|python|node-fetch|axios/i;

const normalizeId = (id: string) => id.replace(/-/g, "").toLowerCase();

/** 공개된 블로그 글인지 — 통합이 볼 수 있는 다른 페이지(프로젝트 등)의 숫자를 건드리지 않게 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isPublishedPost(page: any): boolean {
  const dbId = process.env.NOTION_POSTS_DATABASE_ID;
  // SDK 버전에 따라 부모가 database_id 또는 data_source_id(+database_id)로 온다
  const parentDb = page?.parent?.database_id;
  return (
    !!dbId &&
    typeof parentDb === "string" &&
    normalizeId(parentDb) === normalizeId(dbId) &&
    page?.properties?.Published?.checkbox === true
  );
}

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

  if (BOT_UA.test(request.headers.get("user-agent") ?? "")) {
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
    const e = error as { code?: string; status?: number };
    if (
      e?.code === "object_not_found" ||
      e?.code === "validation_error" ||
      e?.status === 404
    ) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    console.error("Error updating views:", error);
    return Response.json({ error: "Failed to update views" }, { status: 500 });
  }
}
