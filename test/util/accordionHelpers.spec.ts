import { describe, it, expect } from "vitest";
import { difficulty, successRate, interactionType } from "~/models/data";
import {
  buildAccordion,
  type AccordionOptions,
} from "~/util/accordionHelpers";

function makeTeam(overrides: Record<string, any> = {}): any {
  return {
    lead: "Rey",
    others: "Team",
    notes: "Notes",
    videos: [],
    difficulty: difficulty.EASY,
    ...overrides,
  };
}

function makeOpts(data: any[], overrides: Partial<AccordionOptions> = {}): AccordionOptions {
  return {
    data,
    phase: "P1",
    alignment: "LS",
    position: "Top",
    isSaved: () => false,
    voteCounts: {},
    getTeamKey: (phase, alignment, position, lead) => `${phase}|${alignment}|${position}|${lead}`,
    isUnitOwned: () => false,
    meetsRelicReq: () => false,
    isMobile: false,
    initialIndex: null,
    ...overrides,
  };
}

const leads = (items: ReturnType<typeof buildAccordion>) => items.map(i => i.content.lead);

// ──────────────────────────────────────────────────────────────
// Single list — no community split
// ──────────────────────────────────────────────────────────────
describe("buildAccordion - single list", () => {
  it("includes every team regardless of creator or video creator", () => {
    const teams = [
      makeTeam({ lead: "Curated" }),
      makeTeam({ lead: "TeamCreator", creator: "Tony" }),
      makeTeam({ lead: "VideoCreator", videos: [{ url: "https://youtu.be/x", creator: "egnards" }] }),
    ];
    const items = buildAccordion(makeOpts(teams));
    expect(leads(items)).toEqual(["Curated", "TeamCreator", "VideoCreator"]);
  });

  it("carries creator into item content", () => {
    const items = buildAccordion(makeOpts([makeTeam({ creator: "Tony" })]));
    expect(items[0].content.creator).toBe("Tony");
  });

  it("flags former community teams (team-level or video-level creator) via isCommunity", () => {
    const items = buildAccordion(makeOpts([
      makeTeam({ lead: "Curated" }),
      makeTeam({ lead: "TeamCreator", creator: "Tony" }),
      makeTeam({ lead: "VideoCreator", videos: [{ url: "https://youtu.be/x", creator: "egnards" }] }),
    ]));
    const byLead = Object.fromEntries(items.map(i => [i.content.lead, i.content.isCommunity]));
    expect(byLead).toEqual({ Curated: false, TeamCreator: true, VideoCreator: true });
  });
});

// ──────────────────────────────────────────────────────────────
// Vote sorting — primary, no threshold
// ──────────────────────────────────────────────────────────────
describe("buildAccordion - vote sorting", () => {
  it("sorts by net votes regardless of difficulty (no threshold)", () => {
    const teams = [
      makeTeam({ lead: "EasyTeam", difficulty: difficulty.VERY_EASY }), // 0 votes
      makeTeam({ lead: "HardTeam", difficulty: difficulty.HARD }),      // +5 votes
    ];
    const items = buildAccordion(makeOpts(teams, { voteCounts: { "P1|LS|Top|HardTeam": 5 } }));
    expect(leads(items)).toEqual(["HardTeam", "EasyTeam"]);
  });

  it("ranks a heavily downvoted team below a lightly upvoted one", () => {
    const teams = [
      makeTeam({ lead: "Downvoted", difficulty: difficulty.VERY_EASY }), // net -25
      makeTeam({ lead: "Upvoted", difficulty: difficulty.HARD }),        // net +1
    ];
    const items = buildAccordion(makeOpts(teams, {
      voteCounts: { "P1|LS|Top|Downvoted": -25, "P1|LS|Top|Upvoted": 1 },
    }));
    expect(leads(items)).toEqual(["Upvoted", "Downvoted"]);
  });

  it("puts saved teams ahead of higher-voted unsaved teams", () => {
    const teams = [
      makeTeam({ lead: "Popular" }),
      makeTeam({ lead: "SavedTeam", difficulty: difficulty.NO_AUTO }),
    ];
    const items = buildAccordion(makeOpts(teams, {
      voteCounts: { "P1|LS|Top|Popular": 10 },
      isSaved: (_p, _a, _pos, lead) => lead === "SavedTeam",
    }));
    expect(leads(items)).toEqual(["SavedTeam", "Popular"]);
  });

  it("sinks community teams below curated ones at equal votes", () => {
    const teams = [
      makeTeam({ lead: "CommunityTeam", creator: "Tony", difficulty: difficulty.VERY_EASY }),
      makeTeam({ lead: "CuratedTeam", difficulty: difficulty.NO_AUTO }),
    ];
    const items = buildAccordion(makeOpts(teams, {
      voteCounts: { "P1|LS|Top|CommunityTeam": 0, "P1|LS|Top|CuratedTeam": 0 },
    }));
    expect(leads(items)).toEqual(["CuratedTeam", "CommunityTeam"]);
  });

  it("still lets a community team with more votes outrank a curated team", () => {
    const teams = [
      makeTeam({ lead: "CuratedTeam" }),
      makeTeam({ lead: "CommunityTeam", creator: "Tony" }),
    ];
    const items = buildAccordion(makeOpts(teams, {
      voteCounts: { "P1|LS|Top|CuratedTeam": 0, "P1|LS|Top|CommunityTeam": 3 },
    }));
    expect(leads(items)).toEqual(["CommunityTeam", "CuratedTeam"]);
  });
});

// ──────────────────────────────────────────────────────────────
// Tiebreakers among equal votes
// ──────────────────────────────────────────────────────────────
describe("buildAccordion - tiebreakers", () => {
  it("prefers owned teams on vote ties", () => {
    const teams = [
      makeTeam({ lead: "Unowned", gameId: "UNOWNED" }),
      makeTeam({ lead: "Owned", gameId: "OWNED" }),
    ];
    const items = buildAccordion(makeOpts(teams, {
      isUnitOwned: (gameId) => gameId === "OWNED",
    }));
    expect(leads(items)).toEqual(["Owned", "Unowned"]);
  });

  it("prefers better success rate on vote ties", () => {
    const teams = [
      makeTeam({ lead: "Unreliable", successRate: successRate.UNRELIABLE }),
      makeTeam({ lead: "Consistent", successRate: successRate.CONSISTENT }),
    ];
    const items = buildAccordion(makeOpts(teams));
    expect(leads(items)).toEqual(["Consistent", "Unreliable"]);
  });

  it("prefers simpler interactions on vote ties", () => {
    const teams = [
      makeTeam({ lead: "Manual", interactionType: [interactionType.MANUAL] }),
      makeTeam({ lead: "Auto", interactionType: [interactionType.AUTO] }),
    ];
    const items = buildAccordion(makeOpts(teams));
    expect(leads(items)).toEqual(["Auto", "Manual"]);
  });

  it("prefers easier difficulty as the final tiebreaker", () => {
    const teams = [
      makeTeam({ lead: "Hard", difficulty: difficulty.HARD }),
      makeTeam({ lead: "VeryEasy", difficulty: difficulty.VERY_EASY }),
    ];
    const items = buildAccordion(makeOpts(teams));
    expect(leads(items)).toEqual(["VeryEasy", "Hard"]);
  });
});

// ──────────────────────────────────────────────────────────────
// defaultOpen
// ──────────────────────────────────────────────────────────────
describe("buildAccordion - defaultOpen", () => {
  it("opens the first item when there is no initial index", () => {
    const items = buildAccordion(makeOpts([makeTeam({ lead: "A" }), makeTeam({ lead: "B" })]));
    expect(items.map(i => i.defaultOpen)).toEqual([true, false]);
  });

  it("opens the item at initialIndex", () => {
    const items = buildAccordion(makeOpts(
      [makeTeam({ lead: "A" }), makeTeam({ lead: "B" })],
      { initialIndex: 1 },
    ));
    expect(items.map(i => i.defaultOpen)).toEqual([false, true]);
  });
});
