import type { CampaignSnapshot, PublicGift } from './campaign.ts';

export const giftPageSize = 6;

export function positiveInteger(value: string | null, fallback: number, max: number) {
  if (!value || !/^\d+$/.test(value)) return fallback;
  return Math.min(Number(value), max);
}

export function paginateGifts(snapshot: CampaignSnapshot, rows: readonly PublicGift[], requested: number, view: string): CampaignSnapshot {
  const number = Math.max(1, Math.min(requested, Math.ceil(rows.length / giftPageSize)));
  const start = (number - 1) * giftPageSize;
  return {
    ...snapshot,
    gifts: rows.slice(start, start + giftPageSize),
    page: {
      number, size: giftPageSize, total: rows.length, view,
      newestId: snapshot.gifts[0]?.id ?? null,
      viewNewestId: rows[0]?.id ?? null,
    },
  };
}

export function pageNumbers(page: number, last: number) {
  const pages = [...new Set([1, page - 1, page, page + 1, last])].filter(number => number >= 1 && number <= last).sort((a, b) => a - b);
  return pages.flatMap((number, index): (number | string)[] => {
    const distance = number - (pages[index - 1] ?? 0);
    if (distance === 2) return [number - 1, number];
    if (distance > 2) return [`ellipsis-${number}`, number];
    return [number];
  });
}
