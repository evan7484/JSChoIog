import type { NextRequest } from "next/server";

// 좋아요·조회수처럼 방문자가 Notion 글의 숫자를 바꾸는 API가 함께 쓰는 검증.
// 로그인이 없는 블로그라 완벽히 막을 수는 없고, 손쉬운 남용(스크립트로 반복 호출,
// 다른 사이트에서 호출, 엉뚱한 페이지 수정)을 걸러내는 것이 목표다.

// 검색엔진·링크 미리보기·스크립트 도구는 사람이 누른 게 아니다
const BOT_UA =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|curl|wget|python|node-fetch|axios/i;

export function isBot(request: NextRequest): boolean {
  const ua = request.headers.get("user-agent") ?? "";
  return !ua || BOT_UA.test(ua);
}

/**
 * 우리 사이트 페이지에서 보낸 요청인지 — 브라우저는 POST/DELETE fetch에 Origin을 항상 붙인다.
 * 다른 사이트가 방문자 브라우저로 숫자를 올리게 하거나, Origin 없는 스크립트 호출을 막는다.
 */
export function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const hosts = [
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
  ].filter((h): h is string => !!h);

  return hosts.includes(originHost);
}

const normalizeId = (id: string) => id.replace(/-/g, "").toLowerCase();

/** 글 DB에 속한 공개 글인지 — 통합이 볼 수 있는 다른 페이지(프로젝트 등)의 숫자를 건드리지 않게 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isPublishedPost(page: any): boolean {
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

/** Notion이 "그런 페이지 없다"고 답한 경우(잘못된 ID 포함) */
export function isMissingPage(error: unknown): boolean {
  const e = error as { code?: string; status?: number };
  return (
    e?.code === "object_not_found" ||
    e?.code === "validation_error" ||
    e?.status === 404
  );
}

// ── 간이 속도 제한 ────────────────────────────────────────────────
// 서버 인스턴스 메모리에만 있으므로 인스턴스가 여러 개면 각자 센다.
// 정확한 한도가 아니라 한 사람이 연타·반복 호출로 숫자를 부풀리는 것을 늦추는 용도.
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

export function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** key가 최근 1분 동안 limit번을 넘었으면 true */
export function isRateLimited(key: string, limit: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // 오래된 키가 쌓이지 않게 가끔 정리
  if (hits.size > 5_000) {
    for (const [k, ts] of hits) {
      if (ts.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}
