import type { data as TeamData } from '~/models/data';
import { successRateValue, interactionComplexity } from '~/util/missionHelpers';
import { getCharacterIcon } from '~/data/displayNames';

export interface AccordionItem {
  label: string;
  content: {
    others: string;
    notes: string;
    videos: { url: string; creator?: string }[];
    difficulty: number;
    omi?: boolean;
    targeted?: boolean;
    successRate?: string;
    interactionType?: string[];
    icon?: string;
    lead: string;
    gameId?: string;
    creator?: string;
    isCommunity: boolean;
    owned: boolean;
    meetsRelic: boolean;
  };
  defaultOpen: boolean;
}

export interface AccordionOptions {
  data: TeamData[];
  phase: string;
  alignment: string;
  position: string;
  isSaved: (phase: string, alignment: string, position: string, lead: string) => boolean;
  voteCounts: Record<string, number>;
  getTeamKey: (phase: string, alignment: string, position: string, lead: string) => string;
  isUnitOwned: (gameId: string | undefined) => boolean;
  meetsRelicReq: (gameId: string | undefined) => boolean;
  isMobile: boolean;
  initialIndex: number | null;
}

/** A community-submitted team: creator on the team or on any of its videos. */
export function isCommunityTeam(d: TeamData): boolean {
  return !!d.creator || !!d.videos?.some(v => v.creator);
}

/** Build accordion items for every team, sorted by community vote totals. */
export function buildAccordion(opts: AccordionOptions): AccordionItem[] {
  const sorted = [...opts.data].sort((a, b) => {
    // Saved teams first
    const aSaved = opts.isSaved(opts.phase, opts.alignment, opts.position, a.lead) ? 0 : 1;
    const bSaved = opts.isSaved(opts.phase, opts.alignment, opts.position, b.lead) ? 0 : 1;
    if (aSaved !== bSaved) return aSaved - bSaved;

    // Net votes descending — the primary community signal, regardless of difficulty
    const aKey = opts.getTeamKey(opts.phase, opts.alignment, opts.position, a.lead);
    const bKey = opts.getTeamKey(opts.phase, opts.alignment, opts.position, b.lead);
    const aVotes = opts.voteCounts[aKey] ?? 0;
    const bVotes = opts.voteCounts[bKey] ?? 0;
    if (aVotes !== bVotes) return bVotes - aVotes;

    // Curated teams above community-submitted ones (their metadata is unreliable)
    const aCommunity = isCommunityTeam(a);
    const bCommunity = isCommunityTeam(b);
    if (aCommunity !== bCommunity) return aCommunity ? 1 : -1;

    // Ownership
    const aOwned = opts.isUnitOwned(a.gameId) ? 0 : 1;
    const bOwned = opts.isUnitOwned(b.gameId) ? 0 : 1;
    if (aOwned !== bOwned) return aOwned - bOwned;

    // Success rate
    const aSR = successRateValue(a.successRate);
    const bSR = successRateValue(b.successRate);
    if (aSR !== bSR) return aSR - bSR;

    // Interaction complexity
    const aIC = interactionComplexity(a.interactionType);
    const bIC = interactionComplexity(b.interactionType);
    if (aIC !== bIC) return aIC - bIC;

    return a.difficulty - b.difficulty;
  });

  return sorted.map((d, index) => ({
    label: !opts.isMobile && d.leadFull ? d.leadFull : d.lead,
    content: {
      others: d.others,
      notes: d.notes,
      videos: d.videos,
      difficulty: d.difficulty,
      omi: d.omi,
      targeted: d.targeted,
      successRate: d.successRate,
      interactionType: d.interactionType,
      icon: d.icon || getCharacterIcon(d.gameId),
      creator: d.creator,
      isCommunity: isCommunityTeam(d),
      lead: d.lead,
      gameId: d.gameId,
      owned: opts.isUnitOwned(d.gameId),
      meetsRelic: opts.meetsRelicReq(d.gameId),
    },
    defaultOpen: opts.initialIndex !== null ? opts.initialIndex === index : index === 0,
  }));
}
