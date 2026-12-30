"use client";

import { useState } from "react";
import { graphql, RelayEnvironmentProvider, useLazyLoadQuery } from "react-relay";
import type { GithubActivityQuery } from "@/__generated__/GithubActivityQuery.graphql";
import Icon from "@/components/icons";
import { createGithubEnvironment, type GithubActivityPayload } from "@/lib/github/environment";
import ContributionCalendar from "./ContributionCalendar";
import RecentPullRequests from "./RecentPullRequests";

interface GithubActivityProps {
  /** 서버(app/about/page.tsx)가 GitHub에서 미리 받아 온 응답 */
  preloaded: GithubActivityPayload;
}

export default function GithubActivity({ preloaded }: GithubActivityProps) {
  // 서버에서 받은 응답을 스토어에 넣은 환경을 한 번만 만든다.
  // 서버 렌더와 브라우저 첫 렌더가 같은 데이터로 그려져 화면이 어긋나지 않는다.
  const [environment] = useState(() => createGithubEnvironment(preloaded));

  return (
    <RelayEnvironmentProvider environment={environment}>
      <GithubActivityContent />
    </RelayEnvironmentProvider>
  );
}

function GithubActivityContent() {
  // 이 쿼리는 자식들이 선언한 fragment를 모으기만 한다.
  // store-only: 이미 스토어에 있는 응답만 읽고 네트워크 요청은 보내지 않는다.
  const data = useLazyLoadQuery<GithubActivityQuery>(
    graphql`
      query GithubActivityQuery {
        user(login: "evan7484") {
          ...ContributionCalendar_user
        }
        ...RecentPullRequests_query
      }
    `,
    {},
    { fetchPolicy: "store-only" }
  );

  return (
    <div className="mb-24">
      <h3 className="mb-8 flex items-center gap-3">
        <Icon name="github" size={30} className="text-orange-500" />
        <span>GitHub</span>
      </h3>
      {/* grid-cols-1: 칸의 최소 너비를 0으로 둬서, 넓은 잔디가 카드를 밀어내지 않고 안에서 스크롤되게 한다 */}
      <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
        {data.user && <ContributionCalendar user={data.user} />}
        <RecentPullRequests query={data} />
      </div>
    </div>
  );
}
