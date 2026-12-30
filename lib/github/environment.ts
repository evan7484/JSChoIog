import {
  createOperationDescriptor,
  Environment,
  Network,
  RecordSource,
  Store,
  type FetchFunction,
} from "relay-runtime";
import GithubActivityQueryNode from "@/__generated__/GithubActivityQuery.graphql";

/** 서버가 GitHub에서 받아 브라우저로 넘기는 응답의 data 부분 */
export type GithubActivityPayload = Record<string, unknown>;

// 브라우저가 보낼 수 있는 요청은 "PR 목록 다음 쪽" 하나뿐이다.
// 토큰은 서버(app/api/github/pulls)에만 있다. 여기서는 개수와 커서만 보내고,
// 어떤 쿼리를 실행할지는 서버가 정한다.
const fetchNextPage: FetchFunction = async (params, variables) => {
  if (params.name !== "RecentPullRequestsPaginationQuery") {
    throw new Error(`지원하지 않는 요청입니다: ${params.name}`);
  }

  const response = await fetch("/api/github/pulls", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ count: variables.count, cursor: variables.cursor }),
  });

  if (!response.ok) {
    throw new Error(`GitHub 활동을 불러오지 못했습니다 (${response.status})`);
  }
  return response.json();
};

/** 서버에서 미리 받은 응답을 스토어에 넣은 Relay 환경을 만든다 */
export function createGithubEnvironment(payload: GithubActivityPayload): Environment {
  const environment = new Environment({
    network: Network.create(fetchNextPage),
    store: new Store(new RecordSource()),
  });

  const operation = createOperationDescriptor(GithubActivityQueryNode, {});
  environment.commitPayload(operation, payload);
  // 화면이 붙기 전에 스토어 정리가 돌아도 이 응답은 남게 한다
  environment.retain(operation);

  return environment;
}
