/**
 * @generated SignedSource<<e28fbea68ac3ffa1fceb91ff60cde7ab>>
 * @lightSyntaxTransform
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
export type ContributionLevel = "FIRST_QUARTILE" | "FOURTH_QUARTILE" | "NONE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type ContributionCalendar_user$data = {
  readonly contributionsCollection: {
    readonly contributionCalendar: {
      readonly totalContributions: number;
      readonly weeks: ReadonlyArray<{
        readonly contributionDays: ReadonlyArray<{
          readonly contributionCount: number;
          readonly contributionLevel: ContributionLevel;
          readonly date: string;
          readonly weekday: number;
        }>;
      }>;
    };
  };
  readonly " $fragmentType": "ContributionCalendar_user";
};
export type ContributionCalendar_user$key = {
  readonly " $data"?: ContributionCalendar_user$data;
  readonly " $fragmentSpreads": FragmentRefs<"ContributionCalendar_user">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "ContributionCalendar_user",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "ContributionsCollection",
      "kind": "LinkedField",
      "name": "contributionsCollection",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "concreteType": "ContributionCalendar",
          "kind": "LinkedField",
          "name": "contributionCalendar",
          "plural": false,
          "selections": [
            {
              "alias": null,
              "args": null,
              "kind": "ScalarField",
              "name": "totalContributions",
              "storageKey": null
            },
            {
              "alias": null,
              "args": null,
              "concreteType": "ContributionCalendarWeek",
              "kind": "LinkedField",
              "name": "weeks",
              "plural": true,
              "selections": [
                {
                  "alias": null,
                  "args": null,
                  "concreteType": "ContributionCalendarDay",
                  "kind": "LinkedField",
                  "name": "contributionDays",
                  "plural": true,
                  "selections": [
                    {
                      "alias": null,
                      "args": null,
                      "kind": "ScalarField",
                      "name": "date",
                      "storageKey": null
                    },
                    {
                      "alias": null,
                      "args": null,
                      "kind": "ScalarField",
                      "name": "weekday",
                      "storageKey": null
                    },
                    {
                      "alias": null,
                      "args": null,
                      "kind": "ScalarField",
                      "name": "contributionCount",
                      "storageKey": null
                    },
                    {
                      "alias": null,
                      "args": null,
                      "kind": "ScalarField",
                      "name": "contributionLevel",
                      "storageKey": null
                    }
                  ],
                  "storageKey": null
                }
              ],
              "storageKey": null
            }
          ],
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "User",
  "abstractKey": null
};

(node as any).hash = "8e415a69f05fbc3716345914519488f2";

export default node;
