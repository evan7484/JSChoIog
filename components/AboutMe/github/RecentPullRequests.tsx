"use client";

import { useState } from "react";
import { graphql, usePaginationFragment } from "react-relay";
import type { RecentPullRequests_query$key } from "@/__generated__/RecentPullRequests_query.graphql";
import type { RecentPullRequestsPaginationQuery } from "@/__generated__/RecentPullRequestsPaginationQuery.graphql";
import PullRequestItem from "./PullRequestItem";

const PAGE_SIZE = 5;

interface RecentPullRequestsProps {
  query: RecentPullRequests_query$key;
}

export default function RecentPullRequests({ query }: RecentPullRequestsProps) {
  const [failed, setFailed] = useState(false);

  // @refetchable이 "다음 쪽"을 가져오는 쿼리(RecentPullRequestsPaginationQuery)를 만들어 주고,
  // @connection이 새로 받은 쪽을 기존 목록 뒤에 이어 붙인다.
  // 검색어를 변수로 두지 않은 이유: 브라우저가 보내는 값은 개수와 커서뿐이어야 해서다.
  const { data, loadNext, hasNext, isLoadingNext } = usePaginationFragment<
    RecentPullRequestsPaginationQuery,
    RecentPullRequests_query$key
  >(
    graphql`
      fragment RecentPullRequests_query on Query
      @argumentDefinitions(
        count: { type: "Int", defaultValue: 5 }
        cursor: { type: "String" }
      )
      @refetchable(queryName: "RecentPullRequestsPaginationQuery") {
        search(
          query: "author:evan7484 is:pr is:public sort:created-desc"
          type: ISSUE
          first: $count
          after: $cursor
        ) @connection(key: "RecentPullRequests_search") {
          edges {
            node {
              ... on PullRequest {
                id
              }
              ...PullRequestItem_pullRequest @alias(as: "pullRequest")
            }
          }
        }
      }
    `,
    query
  );

  // 검색 결과는 이슈일 수도 있는 타입이라, PR일 때만 pullRequest 키가 채워진다(@alias)
  const pullRequests = (data.search.edges ?? []).flatMap((edge) => {
    const node = edge?.node;
    return node?.id && node.pullRequest ? [{ id: node.id, key: node.pullRequest }] : [];
  });

  const loadMore = () => {
    if (isLoadingNext) return;
    setFailed(false);
    loadNext(PAGE_SIZE, {
      onComplete: (error) => {
        if (error) setFailed(true);
      },
    });
  };

  return (
    <div>
      <h4 className="mb-2 text-gray-900 dark:text-gray-50">최근에 올린 PR</h4>
      <ul className="divide-y divide-gray-100 dark:divide-gray-700">
        {pullRequests.map((pullRequest) => (
          <PullRequestItem key={pullRequest.id} pullRequest={pullRequest.key} />
        ))}
      </ul>
      {hasNext && (
        <button
          type="button"
          onClick={loadMore}
          disabled={isLoadingNext}
          className="mt-4 rounded-xl bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200 disabled:opacity-60 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600"
        >
          {isLoadingNext ? "불러오는 중" : "더 보기"}
        </button>
      )}
      {failed && (
        <p role="status" className="mt-2 text-sm text-red-600 dark:text-red-400">
          다음 목록을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요.
        </p>
      )}
    </div>
  );
}
