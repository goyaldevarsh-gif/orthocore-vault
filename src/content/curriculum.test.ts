import { describe, expect, it } from 'vitest';
import { TOPIC_MAP } from '.';
import { CURRICULUM, isLive, pagesOf, PLACE_OF_PAGE, PLACES, searchCurriculum, topicsOf } from './curriculum';
import { statusOf } from '../lib/progress';

describe('master curriculum', () => {
  it('has three arthroplasty sections with 88 topics and the arthroscopy section', () => {
    expect(CURRICULUM.filter((s) => s.group !== 'trauma' && s.group !== 'ward' && s.group !== 'paeds' && s.group !== 'sports' && s.group !== 'rehab' && s.group !== 'metabolic' && s.group !== 'infection' && s.group !== 'radiology' && s.group !== 'opd' && s.group !== 'oncology' && s.group !== 'drugs').map((s) => [s.id, topicsOf(s).length])).toEqual([['knee', 26], ['hip', 26], ['common', 37], ['shoulder-arth', 1], ['scopy-common', 10], ['scopy-knee', 51], ['scopy-shoulder', 35], ['scopy-other', 3]]);
    expect(PLACES.filter((p) => p.section.group !== 'trauma' && p.section.group !== 'ward' && p.section.group !== 'paeds' && p.section.group !== 'sports' && p.section.group !== 'rehab' && p.section.group !== 'metabolic' && p.section.group !== 'infection' && p.section.group !== 'radiology' && p.section.group !== 'opd' && p.section.group !== 'oncology' && p.section.group !== 'drugs').length).toBe(189);
    const arthro = PLACES.filter((p) => p.section.group === 'arthroplasty');
    const at = (n: number) => arthro[n - 1].topic.id;
    expect([at(14), at(27), at(53), at(69), at(89)]).toEqual(['tkr-gap-balancing', 'hip-anatomy', 'comparative-anatomy', 'arthroplasty-vte', 'adv-old-infection']);
  });
  it('uses every id once, and no topic id clashes with a page', () => {
    const ids = [...CURRICULUM.flatMap((s) => [s.id, ...s.categories.map((c) => c.id)]), ...PLACES.map((p) => p.topic.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of PLACES) expect(TOPIC_MAP[p.topic.id], p.topic.id).toBeUndefined();
  });
  it('links each page once, to a built page whose breadcrumb matches its place', () => {
    const pages = CURRICULUM.flatMap(pagesOf);
    expect(new Set(pages).size).toBe(pages.length);
    for (const id of pages) {
      const p = PLACE_OF_PAGE[id];
      expect(TOPIC_MAP[id]?.status, id).toBe('full');
      expect(TOPIC_MAP[id].crumb, id).toBe(`${p.section.title} / ${p.category.title}`);
    }
  });
  it('finds topics, categories, sections and lessons', () => {
    const top = (q: string) => searchCurriculum(q)[0];
    expect(top('gap balancing')).toMatchObject({ kind: 'topic', place: { topic: { id: 'tkr-gap-balancing' } } });
    expect(top('templating')).toMatchObject({ kind: 'topic', place: { topic: { id: 'templating' } } });
    expect(searchCurriculum('implant science').some((h) => h.kind === 'category' && h.category.id === 'implant-science')).toBe(true);
    expect(searchCurriculum('common to hip').some((h) => h.kind === 'section')).toBe(true);
    expect(searchCurriculum('two philosophies')).toMatchObject([{ kind: 'lesson', place: { topic: { id: 'tkr-gap-balancing' } } }]);
    expect(searchCurriculum('tka approaches').some((h) => h.kind === 'topic' && h.place.topic.id === 'tkr-approaches')).toBe(true);
    expect(searchCurriculum('zzz')).toEqual([]);
  });
  it('completes a topic only when every page is marked, never by opening it', () => {
    const t = PLACES.find((p) => p.topic.id === 'hip-oa-avn')!.topic;
    const [a, b] = t.pages!;
    const none = new Set<string>();
    expect(isLive(t)).toBe(true);
    expect(statusOf(t, none, none)).toBe('none');
    expect(statusOf(t, none, new Set([a, b]))).toBe('started');
    expect(statusOf(t, new Set([a]), none)).toBe('started');
    expect(statusOf(t, new Set([a, b]), none)).toBe('done');
  });
});
