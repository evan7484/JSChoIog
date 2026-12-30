"use client";

import { graphql, useFragment } from "react-relay";
import type { ContributionCalendar_user$key } from "@/__generated__/ContributionCalendar_user.graphql";

// GitHub가 나눠 주는 단계(없음 ~ 4단계)를 사이트 강조색(오렌지) 농도로 옮긴다
const LEVEL_CLASS: Record<string, string> = {
  NONE: "bg-gray-100 dark:bg-gray-700",
  FIRST_QUARTILE: "bg-orange-200 dark:bg-orange-900",
  SECOND_QUARTILE: "bg-orange-300 dark:bg-orange-700",
  THIRD_QUARTILE: "bg-orange-400 dark:bg-orange-500",
  FOURTH_QUARTILE: "bg-orange-600 dark:bg-orange-400",
};

interface ContributionCalendarProps {
  user: ContributionCalendar_user$key;
}

export default function ContributionCalendar({ user }: ContributionCalendarProps) {
  const data = useFragment(
    graphql`
      fragment ContributionCalendar_user on User {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                weekday
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    `,
    user
  );

  const calendar = data.contributionsCollection.contributionCalendar;
  const label = `최근 1년 기여 ${calendar.totalContributions.toLocaleString("ko-KR")}회`;

  return (
    <div>
      <h4 className="mb-3 text-gray-900 dark:text-gray-50">{label}</h4>
      {/* 칸 하나하나는 읽어 줄 필요가 없어 그림 한 장으로 알린다 */}
      {/* 좁은 화면에서는 가로 스크롤 — 글 방향을 뒤집어 최근 주(오른쪽 끝)가 먼저 보이게 한다 */}
      <div
        role="img"
        aria-label={label}
        className="overflow-x-auto pb-2 [direction:rtl] lg:[direction:ltr]"
      >
        {/* 세로 7칸(일~토)을 채우고 다음 주로 넘어간다. 첫 주가 주중에 시작해도 요일 줄이 맞는다 */}
        <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px] [direction:ltr]">
          {calendar.weeks.flatMap((week) =>
            week.contributionDays.map((day) => (
              <span
                key={day.date}
                title={`${day.date} ${day.contributionCount}회`}
                style={{ gridRowStart: day.weekday + 1 }}
                className={`size-[11px] rounded-[3px] ${LEVEL_CLASS[day.contributionLevel] ?? LEVEL_CLASS.NONE}`}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
