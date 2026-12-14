import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { formatRegionDate } from '../lib/utils';

const { holidays } = JSON.parse(
  readFileSync(new URL('../public/data/holidays.json', import.meta.url), 'utf8'),
) as { holidays: { date: string; event: { en: string } }[] };

describe('2027 events', () => {
  const next = holidays.filter((entry) => entry.date.startsWith('2027-'));

  it('has the fixed date events', () => {
    expect(next).toHaveLength(21);
    expect(next.filter((entry) => entry.event.en === 'Nawroz Kurdish New Year').map((entry) => entry.date))
      .toEqual(['2027-03-21', '2027-03-22', '2027-03-23']);
  });

  it('has no moving religious dates', () => {
    expect(next.filter((entry) => /Eid|Ramadan|Muharram|Ashura|Prophet|Easter|Ascension|Jama|Yazidis? New Year/.test(entry.event.en)))
      .toEqual([]);
  });
});

describe('formatRegionDate', () => {
  it('shows the current month, not a fixed one', () => {
    const date = new Date('2026-12-14T09:00:00Z');
    expect(formatRegionDate(date, 'en', 'Asia/Baghdad')).toBe('14 Kanuni Yekem 2026');
    expect(formatRegionDate(date, 'ku', 'Asia/Damascus')).toBe('14ی کانوونی یەکەمی 2026');
  });

  it('uses the date in the region time zone', () => {
    const date = new Date('2026-12-31T22:30:00Z');
    expect(formatRegionDate(date, 'en', 'Europe/Istanbul')).toBe('1 Kanuni Duwem 2027');
  });
});
