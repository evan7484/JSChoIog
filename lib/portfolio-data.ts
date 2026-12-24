// 포트폴리오 내용의 단일 소스 — "최준서_포트폴리오" PDF(프론트엔드 판)와 같은 구성.
// 순서: 01 루게더, 02 JSChoIog, 03 SEED+, 04 E2E 테스트.
// 문장, 숫자, 코드를 고칠 때는 이 파일만 건드리면 된다. 화면 구조는 components/portfolio/*.
// 본문 문자열 안의 **굵게** 표기는 강조로 렌더된다.

export interface CodeSample {
  file: string;
  code: string;
  /** 하이라이트 문법 — 기본 typescript */
  lang?: "typescript" | "nginx";
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type Block =
  | { type: "text"; label?: string; body: string }
  | { type: "list"; label?: string; items: string[] }
  | { type: "code"; sample: CodeSample; caption?: string }
  | { type: "terminal"; lines: { text: string; tone?: "fail" | "pass" }[]; caption?: string }
  | { type: "flow"; title: string; steps: string[] }
  /** 옅은 바탕 위 번호 목록 — 순서가 있는 사건의 흐름 */
  | { type: "steps"; title: string; items: string[] }
  | {
      type: "bars";
      label?: string;
      groups: { title: string; rows: { label: string; value: string; ratio: number; after?: boolean }[] }[];
      note: string;
    }
  | { type: "coords" }
  | { type: "shot"; shot: Shot }
  /** 왼쪽 파란 선이 붙은 맺음 문단 — 결과 / 배운 것 / 캐시를 쓴 곳 … */
  | { type: "result"; label: string; body: string };

export interface Case {
  title: string;
  /** 제목 줄 오른쪽에 놓이는 분야 라벨 — UX / 성능 / 테스트 … */
  tags?: string[];
  /** 2단 위에 한 줄로 놓이는 블록 */
  lead?: Block[];
  left?: Block[];
  right?: Block[];
  /** 첫 2단 아래에 놓이는 둘째 2단 */
  second?: { left: Block[]; right: Block[] };
  /** 2단 아래에 한 줄로 놓이는 블록 */
  tail?: Block[];
}

export interface Stat {
  label?: string;
  value: string;
  body: string;
}

export interface Project {
  id: string;
  no: string;
  name: string;
  tagline: string;
  period: string;
  /** 목차에 쓰는 한 줄 요약 */
  covers: string;
  link: { label: string; href: string };
  /** /about 카드에 쓰는 앱 아이콘 — 없으면 카드에 나오지 않는다 */
  icon?: string;
  overview: { label: string; lines: string[] }[];
  /** 개요 표 아래의 굵은 지표 */
  metrics?: Stat[];
  intro: Block[];
  screens?: { title: string; main: Shot; pair: [Shot, Shot]; caption: string };
  cases: Case[];
  stats?: { title: string; items: Stat[] };
  closing?: Block;
}

export const profile = {
  name: "최준서",
  title: "Frontend Developer",
  lead: "프론트엔드 개발자는 제품이 사용자에게 나가기 전, 마지막으로 완성도를 점검하고 책임지는 사람이라고 생각합니다.",
  intro:
    "그 점이 좋고, 제가 잘할 수 있는 일이기도 합니다. 사용자가 느끼는 손맛, 그 작은 사용성과 사용자 경험이 완성도를 결정한다고 믿기 때문에 화면의 작은 불편도 그냥 넘기지 않습니다.",
  highlights: [
    {
      label: "손끝의 차이",
      value: "12 → 2회",
      body: "편집기에서 가구를 한 번 선택할 때 다시 그려지는 타일 수. 출시 뒤에도 사용자 제보에서 원인을 찾아 계속 다듬었습니다.",
    },
    {
      label: "무엇을 확인할지",
      value: "8 → 0건",
      body: "아이폰 duo 화면 대응 중 찾은 배치 결함 수. 먼저 실패하는 E2E 테스트로 적어 두고, 고친 뒤 통과로 바꿨습니다.",
    },
  ] satisfies Stat[],
  links: [
    { label: "Email", text: "evan7484@naver.com", href: "mailto:evan7484@naver.com" },
    { label: "GitHub", text: "github.com/evan7484", href: "https://github.com/evan7484" },
    {
      label: "LinkedIn",
      text: "linkedin.com/in/준서-최",
      href: "https://www.linkedin.com/in/%EC%A4%80%EC%84%9C-%EC%B5%9C-6b46a4395/",
    },
    { label: "Blog", text: "jschoiog.site", href: "https://www.jschoiog.site" },
  ],
  education: "건국대학교 컴퓨터공학부 (2027.08 졸업 예정)",
  path: "동아리 첫 팀 프로젝트에서 버튼과 입력창을 만들던 저는, 지금 요소를 고르고 옮기고 되돌리는 편집기의 핵심 동작을 설계하고 있습니다. 앞으로는 **누구나 무언가를 만들 수 있게 돕는 도구**를 만드는 프론트엔드 엔지니어가 되고 싶습니다. 배운 것은 문서로 정리해 소실되지 않는 지식으로 남기겠습니다.",
  principles: [
    {
      name: "동작과 편함은 다르다",
      body: "제 눈에는 정상이던 화면이 사용자에게는 불편했습니다. 사소한 어색함 하나가 제품 전체의 완성도로 읽혔습니다.",
    },
    {
      name: "실패하는지부터 확인한다",
      body: "처음 만든 E2E 테스트는 통과했지만 얼마 전 고친 문제를 잡지 못했습니다. 문제가 생겼을 때 실패하는지부터 확인합니다.",
    },
    {
      name: "구조는 직접 쥔다",
      body: "AI가 코드를 쓰더라도 구조는 직접 파악하고, 구조를 바꾸는 결정은 맡기지 않습니다.",
    },
  ],
};

export const projects: Project[] = [
  {
    id: "rougether",
    no: "01",
    name: "루게더",
    tagline:
      "루틴을 지키면 방이 자라는 소셜 할 일 관리 앱. 프론트엔드가 혼자라 한 코드로 세 플랫폼을 만들 수 있는 React Native(Expo)를 선택해 iOS와 Android에 출시하고, 같은 코드로 웹(PWA)과 데스크톱도 운영",
    period: "2026.04 ~ 현재",
    covers: "자유 배치 편집기 설계, 선택과 렌더 최적화, 웹 버전, 데이터로 확인한 튜토리얼",
    link: { label: "app.rougether.com", href: "https://app.rougether.com" },
    icon: "/portfolio/rougether-icon.png",
    overview: [
      { label: "역할", lines: ["프론트엔드 1인 (앱, 웹)", "서버 기능 일부"] },
      { label: "팀", lines: ["SW마에스트로 17기", "2인 팀 tripleS"] },
      { label: "기간", lines: ["2026.04 ~ 현재", "운영 중"] },
      { label: "스택", lines: ["React, RN Web, Expo", "TypeScript, Reanimated"] },
    ],
    metrics: [
      { value: "2,500명+", body: "가입자" },
      { value: "96.1%", body: "온보딩 완료율" },
    ],
    intro: [
      {
        type: "text",
        body: "제 코드가 사용자의 손끝에 닿는다는 것을 가장 진하게 느낀 화면이 방 꾸미기 편집기입니다. 정해진 칸에 가구를 넣던 방식을 마음대로 끌어 놓는 자유 배치 편집기로 바꿨고, 출시 뒤에도 이 화면을 계속 다듬었습니다.",
      },
    ],
    screens: {
      title: "서비스 화면 (웹)",
      main: {
        src: "/portfolio/rougether-editor-selected.jpg",
        alt: "루게더 방 꾸미기 편집기 — 가구를 선택해 회전, 반전, 순서, 삭제 도구가 나타난 상태",
        width: 1457,
        height: 812,
      },
      pair: [
        {
          src: "/portfolio/rougether-editor.jpg",
          alt: "루게더 편집기와 가구 카탈로그",
          width: 1457,
          height: 800,
        },
        {
          src: "/portfolio/rougether-calendar.jpg",
          alt: "루게더 달력 — 넓은 창의 2단 레이아웃",
          width: 1457,
          height: 800,
        },
      ],
      caption:
        "위: 방 꾸미기 편집기. 가구를 선택하면 회전, 반전, 앞뒤 순서, 삭제 도구가 나타납니다. 아래: 편집기와 가구 카탈로그, 달력(넓은 창의 2단 레이아웃)",
    },
    cases: [
      {
        title: "CASE 1. 칸에 끼워 넣던 방 꾸미기를 자유 배치 편집기로",
        tags: ["설계", "인터랙션"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "방 꾸미기는 정해진 칸에만 가구를 넣는 방식이었습니다. 끌어서 아무 데나 놓고 회전, 반전, 크기, 앞뒤 순서를 바꾸는 편집기로 만들려면 화면보다 **저장되는 문서를 어떻게 정의할지**가 먼저였습니다. 같은 방이 폰, 웹, 친구 방, 작은 미리보기 타일에 모두 그려지기 때문입니다.",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "**0~1 정규화 좌표.** 픽셀이 아니라 방 크기에 대한 비율로 저장해 어떤 화면에서도 같은 자리에 놓입니다.",
              "**리비전으로 충돌 방지.** 폰과 웹에서 동시에 고치면 늦은 쪽이 409를 받고 다시 불러옵니다.",
              "**드래그 중에는 리렌더 0회.** 손가락을 따라가는 값은 Reanimated로 UI 스레드에서만 움직이고, 놓는 순간 한 번만 상태에 반영합니다.",
            ],
          },
        ],
        right: [
          { type: "coords" },
          {
            type: "result",
            label: "성과",
            body: "같은 방 문서가 폰, 웹, 친구 방, 미리보기 타일에 같은 배치로 그려집니다. 아래 기능도 출시 뒤 이 문서 구조 위에 더했습니다.",
          },
          {
            type: "list",
            label: "출시 뒤에 더한 것",
            items: [
              "**실행 취소와 다시 실행.** 명령 패턴 대신 스냅샷 스택으로 구현했습니다. 모든 편집이 불변 갱신이라 바뀌지 않은 가구는 스냅샷끼리 공유합니다. 최대 50단계이고, 변화가 없는 편집은 쌓지 않습니다.",
              "**웹 키보드 단축키.** 방향키 연타는 한 단계로 묶어 한 번에 되돌립니다.",
              "**스마트 가이드.** 다른 가구의 중심선이나 방 가운데에 가까워지면 붙습니다.",
            ],
          },
        ],
      },
      {
        title: "CASE 2. 가구를 끌면 다른 가구가 같이 움직이던 문제",
        tags: ["UX", "인터랙션"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "사용자 제보였습니다. 가구가 몰린 곳에서 특히 심했습니다. 눈으로는 아래 러그를 잡았는데 실제로는 위에 있는 램프가 끌려갔습니다. 원인은 두 가지였습니다.",
          },
          {
            type: "list",
            items: [
              "**선택이 입력에 영향을 주지 않았습니다.** 선택은 테두리를 그리는 데만 쓰였고 드래그는 모든 가구에 붙어 있었습니다.",
              "**터치 영역이 그림이 아니라 정사각형 박스였습니다.** 가구 이미지의 투명한 여백까지 터치를 받았습니다.",
            ],
          },
        ],
        right: [
          {
            type: "list",
            label: "해결",
            items: [
              "드래그와 크기 조절은 **선택한 가구만** 받도록 제스처를 분리했습니다.",
              "터치 영역을 박스의 78%로 줄여 투명한 모서리를 제외하고, 작은 가구는 **최소 44pt**를 보장했습니다.",
              "겹친 곳에서는 위에 그려진 가구가 먼저 선택되도록 그리는 순서와 선택 순서를 맞췄습니다.",
            ],
          },
          {
            type: "result",
            label: "성과",
            body: "선택한 가구만 움직입니다. 선택과 조작을 나눈 이 구조가 이후 실행 취소와 단축키의 바탕이 됐습니다.",
          },
        ],
      },
      {
        title: "CASE 3. 가구 하나를 선택하면 가구 목록 전체가 다시 그려지던 문제",
        tags: ["성능"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "편집기는 위쪽 캔버스와 아래쪽 카탈로그 패널이 한 화면의 상태를 함께 씁니다. 렌더 횟수를 세어 보니 방 안 가구를 **한 번 선택할 때 타일이 12번** 다시 그려졌습니다(데모 카탈로그 10종 + 방 가구 2개). 실제 카탈로그는 189종이라 차이는 더 커집니다. 그리드와 타일에 memo 경계가 없고, 콜백 12곳이 인라인 함수라 매번 새 참조가 내려가는 것이 원인이었습니다.",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "그리드와 타일에 **memo 경계**를 두고 **콜백 참조를 고정**했습니다.",
              "타일마다 배열을 훑던 배치 여부 확인을 Set 조회로 바꿨습니다.",
              "**렌더 횟수 테스트**를 추가해 다시 늘어나면 CI에서 실패합니다.",
            ],
          },
        ],
        right: [
          {
            type: "bars",
            label: "성과",
            groups: [
              {
                title: "가구 1회 선택당 타일 렌더",
                rows: [
                  { label: "수정 전", value: "12회", ratio: 1 },
                  { label: "수정 후", value: "2회", ratio: 2 / 12, after: true },
                ],
              },
              {
                title: "방 렌더 시간 (Jest, 좌석 12칸 × 40커밋)",
                rows: [
                  { label: "수정 전", value: "3.8ms", ratio: 1 },
                  { label: "수정 후", value: "2.1ms", ratio: 2.1 / 3.8, after: true },
                ],
              },
            ],
            note: "커밋당 −45%. 테스트 환경에서 잰 값이며 실기기 프레임은 따로 재지 않았습니다.",
          },
          {
            type: "result",
            label: "배운 것",
            body: "작은 손맛 하나가 누군가의 창작을 편하게도, 답답하게도 만듭니다. 그 차이는 렌더 횟수를 직접 세어 보고 찾았습니다.",
          },
        ],
      },
      {
        title: "CASE 4. 웹의 넓은 창에서 데스크톱 레이아웃이 적용되지 않던 문제",
        tags: ["레이아웃"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "앱 코드를 정적 웹으로 빌드해 PWA로 배포했습니다. 넓은 창에서는 480px 폰 화면을 가운데에 두고, 960px 이상에서는 2단 레이아웃으로 보여 줍니다(최대 1200px).",
          },
          {
            type: "text",
            body: "정적 빌드는 창 폭을 모른 채 HTML을 만듭니다. 브라우저의 첫 렌더가 그 HTML과 다르면 React가 className 차이를 고치지 않아 **프레임이 끝내 붙지 않았습니다.**",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "첫 렌더는 정적 HTML과 같게(프레임 없이) 그리고, 마운트된 뒤에 프레임을 적용했습니다.",
              "루트가 Fragment와 View 사이에서 바뀌면 하위 트리 전체가 다시 마운트되므로, 프레임 여부와 상관없이 **항상 같은 엘리먼트 트리**를 그리게 했습니다.",
            ],
          },
        ],
        right: [
          {
            type: "code",
            sample: {
              file: "src/hooks/use-app-frame.ts",
              code: `export function resolveAppFrame(
  os, window, hydrated = true,
) {
  const framed = hydrated && os === 'web'
    && window.width > APP_FRAME_MAX_WIDTH;
  if (!framed)
    return { ...window, framed, split: false };
  const split =
    window.width >= SPLIT_MIN_WINDOW_WIDTH;
  const width = split
    ? Math.min(window.width, SPLIT_FRAME_MAX_WIDTH)
    : APP_FRAME_MAX_WIDTH;
  return { ...window, width, framed, split };
}

export function useAppFrame() {
  const window = useWindowDimensions();
  const hydrated = useHydrated();
  return resolveAppFrame(
    Platform.OS, window, hydrated);
}`,
            },
            caption:
              "코드 발췌(타입 생략, 줄바꿈 조정). useHydrated는 웹의 첫 렌더에서 false, 마운트 뒤 true를 돌려줍니다. 판단 로직을 순수 함수로 분리해 창 폭별 결과를 테스트합니다.",
          },
        ],
        second: {
          left: [
            {
              type: "shot",
              shot: {
                src: "/portfolio/rougether-home-split.jpg",
                alt: "루게더 웹 홈 — 왼쪽에 방, 오른쪽에 오늘의 할 일이 놓인 2단 레이아웃",
                width: 1365,
                height: 726,
              },
            },
          ],
          right: [
            {
              type: "list",
              label: "성과: 실제 화면 (창 폭 960px 이상)",
              items: [
                "왼쪽에 방, 오른쪽에 오늘의 할 일을 나란히 둔 2단 레이아웃입니다.",
                "창이 더 좁아지면 480px 폰 화면 한 단으로 바뀝니다.",
                "폰 앱과 같은 코드가 그리는 화면입니다.",
              ],
            },
          ],
        },
      },
      {
        title: "CASE 5. 가입한 날 아무것도 하지 않고 나가던 문제",
        tags: ["데이터", "온보딩"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "9월 초 관리자 화면에서 가입자 98명 중 온보딩을 마친 사람은 61명, 다음 날 다시 들어온 비율은 8.8%였습니다. 앱에 들어와도 **무엇부터 해야 할지 모르고 나간다**고 판단했습니다.",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "첫 루틴을 직접 등록하던 단계를 빼고, 가입 직후 **'오늘 루틴 1개 완료'를 첫 미션**으로 주는 튜토리얼로 바꿨습니다.",
              "긴 설명 대신 코치마크로 눌러야 할 버튼만 하나씩 짚고, 단계를 건너뛰지 못하게 했습니다.",
            ],
          },
        ],
        right: [
          {
            type: "bars",
            label: "성과",
            groups: [
              {
                title: "앱을 연 사람 중 루틴을 1번 이상 완료한 비율 (GA4)",
                rows: [
                  { label: "이전", value: "10%", ratio: 10 / 54 },
                  { label: "이후", value: "54%", ratio: 1, after: true },
                ],
              },
            ],
            note: "이전은 바꾸기 전 4주(150명 중 15명), 이후는 바꾼 뒤 8주(289명 중 156명)",
          },
          {
            type: "result",
            label: "한계와 다음",
            body: "A/B 실험이 아니라 전후 비교입니다. 새로 들어오는 사람이 한 주에 30명 안팎이라 두 그룹으로 나눌 표본이 되지 않아, 두 기간의 신규 사용자 비율이 비슷한지(82%, 78%) 확인하고 비교했습니다. 다음 날 재방문율은 GA4 기준으로 큰 차이가 없었습니다. 첫날 행동은 바뀌었지만 다시 오게 하는 일은 남아 있습니다.",
          },
        ],
      },
      {
        title: "그 밖에 한 일",
        lead: [
          {
            type: "list",
            items: [
              "**신고와 차단을 화면, 서버 API, 관리자 화면까지.** 피드와 거래소에 사용자가 올린 글이 있어 앱스토어 심사 지침의 사용자 생성 콘텐츠 요건이 필요했습니다. 앱의 신고 메뉴와 차단 목록, 서버(Spring Boot)의 신고 API와 차단 API, 관리자 화면의 신고 처리를 만들었습니다. 차단한 사용자는 피드, 댓글, 알림, 거래소 목록에서 빠집니다.",
              "**웹 접근성.** 스토리북의 모든 스토리에 axe 검사를 붙이고, RN Web이 옮기지 않던 접근성 상태를 개별 aria-* 속성으로 바꿔 ARIA 위반 54건을 0건으로 줄였습니다(예외 1건). 이후 회귀는 CI가 막습니다.",
              "**웹 구글 로그인.** 구글 버튼이 iframe으로 바뀌며 로그인이 막힌 문제를 OAuth 리다이렉트 방식으로 바꿔 해결하고, state, nonce 검증과 회귀 테스트를 더했습니다.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "jschoiog",
    no: "02",
    name: "JSChoIog",
    tagline:
      "Notion에서 쓴 글을 Next.js가 그리는 기술 블로그. 검색으로 읽혀야 하는 사이트라 서버 렌더링과 SEO를 직접 다뤘습니다",
    period: "2025.09 ~ 현재",
    covers: "응답 상태 코드와 색인, 정적 생성과 재검증, 검색 노출 구성, GraphQL과 Relay",
    link: { label: "jschoiog.site", href: "https://www.jschoiog.site" },
    overview: [
      { label: "역할", lines: ["1인 개발", "운영"] },
      { label: "팀", lines: ["개인 프로젝트"] },
      { label: "기간", lines: ["2025.09 ~ 현재", "운영 중"] },
      { label: "스택", lines: ["Next.js(App Router), TypeScript", "Tailwind, Notion API, Vercel"] },
    ],
    intro: [
      {
        type: "list",
        items: [
          "검색으로 읽혀야 하는 기술 블로그라 **SEO에 유리한 Next.js**를 골랐습니다. 글은 원래 공부 기록을 쓰던 Notion에서 쓰고 API로 읽어, 글을 올릴 때 커밋이나 배포가 필요 없습니다.",
          "GDGoC Konkuk 결과 공유회 **최우수 스터디(1위)**",
        ],
      },
    ],
    cases: [
      {
        title: "CASE 1. 없는 글 주소가 404가 아니라 200으로 응답하던 문제",
        tags: ["SEO", "서버 렌더링"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "없는 글의 주소가 404 대신 **200**으로 응답했습니다(소프트 404). 주소를 슬러그로 바꾼 글의 옛 주소도 308 대신 200과 meta refresh로 응답했습니다. Next.js가 noindex를 넣어 색인은 막아 주지만, 상태 코드를 보는 크롤러와 분석 도구에는 없는 글이 정상 페이지로 보이고, 주소가 영구히 바뀌었다는 것도 코드로 알리지 못했습니다.",
          },
          {
            type: "text",
            label: "원인",
            body: "loading.tsx가 /blog 아래 전체를 Suspense로 감싸고 있었습니다. 스켈레톤이 200으로 먼저 전송된 뒤에 notFound()와 permanentRedirect()가 호출돼 **이미 보낸 상태 코드를 바꾸지 못했습니다.** 같은 라우트에서 loading.tsx만 넣었다 빼며 응답을 비교해 확인했습니다.",
          },
        ],
        right: [
          {
            type: "list",
            label: "해결",
            items: [
              "목록의 스켈레톤 경계를 목록 라우트 그룹 안으로 옮겨, 글 라우트를 경계 밖으로 뺐습니다.",
              "404와 308 분기를 **Suspense 바깥인 레이아웃**에서 처리했습니다.",
              "레이아웃, 메타데이터, 페이지가 같은 글을 각각 조회하므로 React cache()로 한 요청 안에서 Notion을 한 번만 호출합니다.",
            ],
          },
          {
            type: "terminal",
            lines: [
              { text: "# 수정 전" },
              { text: "/blog/post/없는-글      200", tone: "fail" },
              { text: "/blog/post/옛-UUID      200 + meta refresh", tone: "fail" },
              { text: "" },
              { text: "# 수정 후" },
              { text: "/blog/post/없는-글      404", tone: "pass" },
              { text: "/blog/post/옛-UUID      308 → /blog/post/슬러그", tone: "pass" },
            ],
            caption: "성과: 주소별 응답 상태 코드. 목록과 본문의 스켈레톤은 그대로 남겼습니다.",
          },
        ],
        tail: [
          {
            type: "result",
            label: "배운 것",
            body: "화면을 스트리밍으로 먼저 보내면 상태 코드는 그 순간 정해집니다. 화면이 맞게 보여도 응답 코드는 따로 확인합니다.",
          },
        ],
      },
      {
        title: "CASE 2. 글을 열 때마다 서버가 Notion을 기다리던 문제",
        tags: ["서버 렌더링", "성능"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "글 페이지에 generateStaticParams가 없어, 방문할 때마다 서버가 Notion을 조회해 페이지를 새로 그렸습니다(cache-control: no-store). 방문자 모두가 **Notion 조회 1.5~2.5초**를 기다렸습니다.",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "공개 글을 **빌드할 때 미리 만들고 30분마다 재검증**합니다. Notion 커버 이미지 주소가 약 1시간 뒤 만료돼 그보다 짧게 잡았습니다.",
              "옛 주소를 새 주소로 넘길 때는 본문을 조회하지 않습니다.",
              "본문 변환과 이전, 다음 글 조회를 동시에 실행합니다.",
            ],
          },
        ],
        right: [
          {
            type: "result",
            label: "성과",
            body: "빌드 결과의 라우트 표에서 글 페이지가 요청마다 렌더(ƒ)에서 정적 생성(●)으로 바뀐 것을 확인했습니다. 방문자는 미리 만든 HTML을 받습니다.",
          },
          {
            type: "list",
            label: "운영하며 고친 것",
            items: [
              "Notion API 요청 한도(429)로 프로덕션 빌드가 실패했습니다. 요청 사이에 350ms 간격을 두고, 429와 5xx는 Notion이 알려 주는 대기 시간을 지켜 다시 시도하게 했습니다.",
              "조회 실패를 '글 없음'으로 처리하던 곳을 고쳐, 멀쩡한 글이 404로 굳거나 본문 없이 배포되지 않게 했습니다.",
              "연속 빌드 3회가 모두 성공했고(이전에는 3회차에 실패), 글 42개의 본문이 빠지지 않은 것을 확인했습니다.",
            ],
          },
        ],
      },
      {
        title: "검색에 필요한 것들",
        lead: [
          {
            type: "list",
            items: [
              "**주소.** 글 주소를 UUID에서 슬러그로 바꾸고 페이지마다 canonical을 지정했습니다.",
              "**검색 결과에 보이는 글.** 요약이 없으면 본문 앞 155자로 description을 만들고, 헤더와 푸터 문구가 검색 결과 요약에 섞이지 않게 했습니다(data-nosnippet).",
              "**구조화 데이터와 공유 이미지.** 글마다 JSON-LD(BlogPosting)와 OG 이미지를 만듭니다.",
              "**sitemap, robots, RSS.** sitemap은 1시간마다 다시 만들어 새 글이 배포 없이 반영됩니다.",
            ],
          },
        ],
      },
      {
        title: "새로 써 본 것: GraphQL과 Relay",
        lead: [
          {
            type: "list",
            items: [
              "About 페이지의 GitHub 섹션(잔디, 최근 PR)을 **GitHub GraphQL API와 Relay**로 만들었습니다. 잔디는 REST API로 받을 수 없어 GraphQL이 필요했습니다.",
              "컴포넌트마다 필요한 필드를 **fragment**로 적고, 서버가 fragment를 모은 쿼리를 한 번 실행합니다. 받은 응답을 Relay 스토어에 넣어, 서버가 그린 화면과 브라우저의 첫 렌더가 같은 데이터로 그려집니다.",
              "더 보기는 @connection 페이지네이션입니다. 토큰은 서버에만 두고 브라우저는 개수와 커서만 보냅니다.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "seedplus",
    no: "03",
    name: "SEED+",
    tagline: "공공데이터와 AI로 상권 분석과 수익률, 생존율 예측을 제공하는 창업 의사결정 웹 서비스",
    period: "2026.02 ~ 현재",
    covers: "화면 12개 영역 구현과 API 전환, 배포 뒤 브라우저 캐시 문제 해결",
    link: { label: "seedplusai.com", href: "https://www.seedplusai.com" },
    icon: "/portfolio/seedplus-icon.png",
    overview: [
      { label: "역할", lines: ["프론트엔드 1인", "(저장소 커밋의 약 95%)"] },
      { label: "팀", lines: ["13명, 6개 직무", "기획, 디자인, 개발, 데이터"] },
      { label: "기간", lines: ["2026.02 ~ 현재", "운영 중"] },
      { label: "스택", lines: ["React, TypeScript, Vite", "Tailwind, TanStack Query, Vitest"] },
    ],
    intro: [
      {
        type: "list",
        items: [
          "화면 12개 영역과 컴포넌트 50여 개를 구현하고 목 데이터를 실제 API로 전환했습니다. 수익률과 생존율 계산기, 내 상가 만들기, 마이페이지, 피드, 생존율 리포트 PDF 출력을 만들었습니다.",
          "스크롤 스냅 랜딩, OG, robots, sitemap, GA 연동을 맡았습니다.",
          "전역 상태는 로그인 Context 하나로 두고, 상권 날씨는 재진입 때 바로 보이게 TanStack Query로 캐시했습니다.",
        ],
      },
    ],
    screens: {
      title: "서비스 화면",
      main: {
        src: "/portfolio/seedplus-weather.jpg",
        alt: "SEED+ 상권 날씨 — 서울 자치구 지도와 시간대별 상권 지표",
        width: 1030,
        height: 594,
      },
      pair: [
        {
          src: "/portfolio/seedplus-store-builder.jpg",
          alt: "SEED+ 내 상가 만들기 — 예상 매출과 수익률 카드",
          width: 1190,
          height: 654,
        },
        { src: "/portfolio/seedplus-landing.jpg", alt: "SEED+ 랜딩 페이지", width: 1456, height: 800 },
      ],
      caption:
        "위: 서울 25개 자치구의 상권 상태를 지도와 지표로 보여 주는 상권 날씨. 아래: 내 상가 만들기(예상 매출, 수익률), 랜딩 페이지",
    },
    cases: [
      {
        title: "CASE 1. 다시 배포해도 브라우저가 옛 파일을 쓰던 문제",
        tags: ["배포"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "AI 서버 주소를 바꿔 다시 배포했는데, 이미 방문했던 브라우저는 **계속 옛 주소로 요청**을 보내고 있었습니다.",
          },
          {
            type: "text",
            body: "nginx에 캐시 헤더가 없으면 브라우저가 파일의 수정 시각으로 **캐시 기간을 스스로 추정**합니다. 그래서 주소가 담긴 env-config.js와 index.html을 서버에 다시 묻지 않고 옛 파일 그대로 썼습니다.",
          },
          {
            type: "list",
            label: "해결",
            items: [
              "**자주 바뀌는 파일은 매번 확인.** env-config.js와 index.html은 no-cache로 두어, 쓰기 전에 바뀌었는지 서버에 묻습니다.",
              "**해시가 붙은 파일은 오래 캐시.** /assets/는 내용이 바뀌면 파일명도 바뀌어서 1년 동안 캐시합니다.",
              "**없는 파일은 404.** index.html이 대신 내려가 JS로 읽히는 일을 막았습니다.",
            ],
          },
          {
            type: "result",
            label: "성과",
            body: "환경변수를 바꾸거나 다시 배포하면, 이미 방문했던 브라우저도 다음 접속에서 새 파일을 받습니다.",
          },
        ],
        right: [
          {
            type: "code",
            sample: {
              file: "nginx.conf",
              lang: "nginx",
              code: `# 자주 바뀌는 파일: 쓰기 전에 서버에 확인
location = /index.html {
  add_header Cache-Control "no-cache" always;
}
location = /env-config.js {
  add_header Cache-Control "no-cache" always;
}

# 해시가 붙은 빌드 산출물: 1년 캐시
# always 없음 -> 404는 캐시되지 않음
location /assets/ {
  add_header Cache-Control
    "public, max-age=31536000, immutable";
  try_files $uri =404;
}`,
            },
            caption: "nginx.conf 발췌. 성공한 응답에만 헤더를 달아, 배포 도중의 404가 1년 동안 캐시되지 않게 했습니다.",
          },
          {
            type: "result",
            label: "캐시를 쓴 곳",
            body: "상권 날씨는 AI 분석에 수십 초가 걸릴 수 있어, TanStack Query로 5분 동안은 받아 둔 결과를 바로 보여 줍니다.",
          },
          {
            type: "result",
            label: "배운 것",
            body: "배포가 끝난 것과 사용자가 새 화면을 보는 것 사이에는 브라우저 캐시가 있다는 것을 이 일로 알았습니다.",
          },
        ],
      },
    ],
  },
  {
    id: "e2e",
    no: "04",
    name: "E2E 테스트",
    tagline: "손으로 눌러 확인하던 화면 흐름을 Playwright로 자동화하고 PR마다 실행",
    period: "2026.11 ~ 현재",
    covers: "손으로 하던 화면 확인을 Playwright로 자동화, PR마다 실행",
    link: {
      label: "github.com/TEAM-SEED-PLUS/SEED-PLUS-FRONTEND",
      href: "https://github.com/TEAM-SEED-PLUS/SEED-PLUS-FRONTEND",
    },
    overview: [
      { label: "역할", lines: ["도입, 테스트 설계", "PR CI 연결"] },
      { label: "대상", lines: ["SEED+ 웹", "루게더 웹(PWA)"] },
      { label: "기간", lines: ["2026.11 ~ 현재"] },
      { label: "스택", lines: ["Playwright, TypeScript", "GitHub Actions"] },
    ],
    intro: [],
    cases: [
      {
        title: "SEED+에서 손으로 하던 화면 확인을 E2E로",
        tags: ["테스트"],
        left: [
          {
            type: "text",
            label: "문제",
            body: "SEED+의 프론트엔드를 혼자 맡다 보니 코드를 고칠 때마다 **모든 화면을 직접 눌러 확인**하는 일이 버거웠습니다. AI가 작성한 코드를 E2E 테스트로 검증하는 사례를 보고 Playwright를 도입했습니다.",
          },
          {
            type: "list",
            items: [
              "처음 만든 테스트는 랜딩에 로그인 버튼이 보이는지 확인했습니다.",
              "얼마 전 고친, 버튼이 1~2초 늦게 뜨는 문제는 **이 테스트로 잡을 수 없었습니다**.",
              "버튼이 나타날 때까지 테스트가 기다려 주어, 늦게 떠도 통과하기 때문입니다.",
            ],
          },
          {
            type: "list",
            label: "해결",
            items: [
              "로그인 확인을 일부러 3초 늦추고, 버튼이 1초 안에 보이는지 확인하는 테스트 추가",
              "인증 요청을 모의해 백엔드와 무관하게 같은 결과",
              "PR CI에 연결, 실패하면 trace와 스크린샷 보관",
            ],
          },
        ],
        right: [
          {
            type: "code",
            sample: {
              file: "e2e/access.spec.ts",
              code: `test(
  '로그인 확인이 느려도 랜딩의 로그인 버튼은 바로 보인다',
  async ({ page }) => {
    await page.route('**/api/v1/auth/csrf',
      async (route) => {
        await new Promise((resolve) =>
          setTimeout(resolve, 3000));
        await route.continue();
      });
    await page.goto('/');
    const loginButton =
      page.getByRole('link', { name: '로그인' });
    await expect(loginButton)
      .toBeVisible({ timeout: 1000 });
  });`,
            },
            caption: "e2e/access.spec.ts 발췌(줄바꿈 조정). 로그인 확인을 3초 늦춰도 버튼이 1초 안에 보여야 통과합니다.",
          },
          {
            type: "list",
            label: "테스트를 만들며 정한 원칙",
            items: [
              "**겪은 문제에서 먼저 고릅니다.**",
              "**문제가 생기면 실패하는지 확인합니다.** 통과만으로는 알 수 없습니다.",
              "**무엇을 확인할지는 직접 정합니다.** AI가 만든 테스트도 읽고 커밋합니다.",
            ],
          },
        ],
      },
    ],
    stats: {
      title: "성과",
      items: [
        { value: "루게더 웹으로 확장", body: "화면 크기 네 가지에서 요소의 위치와 크기를 수치로 확인합니다." },
        {
          value: "8 → 0건",
          body: "아이폰 duo 화면 대응 중 찾은 배치 결함. 실패하는 테스트로 먼저 적어 두고 고쳤습니다.",
        },
        { value: "PR마다 실행", body: "두 프로젝트 모두 PR에서 돌고, 실패하면 기록이 남습니다." },
      ],
    },
    closing: {
      type: "result",
      label: "배운 것",
      body: "테스트가 통과한다고 해서 걱정하던 문제까지 확인된 것은 아니었습니다. AI가 코드와 테스트를 빠르게 만들어 줘도 무엇을 확인할지는 제가 정해야 합니다.",
    },
  },
];

/** 목차 — 표지의 CONTENTS 표가 쓴다 */
export const contents = projects.map((p) => ({
  id: p.id,
  no: p.no,
  name: p.name,
  covers: p.covers,
  period: p.period,
}));
