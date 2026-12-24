"use client";

import { graphql, useFragment } from "react-relay";
import type { PullRequestItem_pullRequest$key } from "@/__generated__/PullRequestItem_pullRequest.graphql";

const STATE_LABEL = {
  MERGED: "병합",
  OPEN: "열림",
  CLOSED: "닫힘",
} as const;

const STATE_CLASS = {
  MERGED: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
  OPEN: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  CLOSED: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300",
} as const;

interface PullRequestItemProps {
  pullRequest: PullRequestItem_pullRequest$key;
}

// 이 컴포넌트가 화면에 쓰는 필드만 fragment에 적는다.
// 목록 쪽은 이 fragment를 펼쳐 넣기만 하고 어떤 필드인지는 모른다.
export default function PullRequestItem({ pullRequest }: PullRequestItemProps) {
  const data = useFragment(
    graphql`
      fragment PullRequestItem_pullRequest on PullRequest {
        title
        url
        number
        state
        createdAt
        repository {
          nameWithOwner
        }
      }
    `,
    pullRequest
  );

  const state = data.state in STATE_LABEL ? (data.state as keyof typeof STATE_LABEL) : null;

  return (
    <li className="flex items-start gap-3 py-3">
      {state && (
        <span
          className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${STATE_CLASS[state]}`}
        >
          {STATE_LABEL[state]}
        </span>
      )}
      <div className="min-w-0">
        <a
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block font-medium text-gray-900 hover:text-orange-600 dark:text-gray-100 dark:hover:text-orange-400 break-keep"
        >
          {data.title}
        </a>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
          {data.repository.nameWithOwner} #{data.number}
          <span aria-hidden="true"> / </span>
          <time dateTime={data.createdAt}>{formatDate(data.createdAt)}</time>
        </p>
      </div>
    </li>
  );
}

// 서버와 브라우저가 같은 글자를 그리도록 시간대를 한국으로 고정한다
function formatDate(iso: string): string {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(iso));
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${pick("year")}.${pick("month")}.${pick("day")}`;
}
