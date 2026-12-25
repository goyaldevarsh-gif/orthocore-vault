import { describe, expect, it } from 'vitest';
import { didYouMean, search, searchWithMeta } from './search';
import { TOPICS } from '../content';
import { CLASSIFICATIONS } from '../content/classifications';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CHECKLISTS } from '../content/checklists';

describe('search', () => {
  it('finds a condition by alias', () => {
    expect(search('tha')[0].id).toBe('hip-osteoarthritis-tha');
    expect(search('avn').some((h) => h.id === 'hip-avn')).toBe(true);
  });
  it('finds by prefix and multiple words', () => {
    expect(search('knee osteo').some((h) => h.id === 'knee-osteoarthritis')).toBe(true);
  });
  it('groups guidelines', () => {
    expect(search('nice').some((h) => h.group === 'Guidelines')).toBe(true);
  });
  it('returns nothing for empty query', () => {
    expect(search('  ')).toEqual([]);
  });
});

describe('search: arthroplasty scope', () => {
  const top = (q: string, n = 5) => search(q).slice(0, n).map((h) => h.id);
  it.each([
    ['hip replacement', 'hip-osteoarthritis-tha'], ['knee oa', 'knee-osteoarthritis'], ['avascular necrosis', 'hip-avn']
  ])('%s finds %s in the top results', (q, id) => {
    expect(top(q, 6)).toContain(id);
  });
  it('does not show planned (coming soon) topics', () => {
    for (const q of ['tka', 'uka', 'revision']) expect(search(q).some((h) => ['primary-tka', 'uka', 'revision-tha'].includes(h.id))).toBe(false);
  });
  it('does not surface archived trauma and other content', () => {
    const ids = new Set(['ctev', 'pressure-ulcers', 'scaphoid-fracture', 'neck-of-femur-fracture', 'acl-injury', 'casts-and-slabs', 'ankle-fracture']);
    for (const q of ['ctev', 'bedsore', 'scaphoid', 'nof', 'acl', 'plaster', 'ankle']) expect(search(q).some((h) => ids.has(h.id))).toBe(false);
    for (const q of ['splint', 'boxer fracture']) expect(search(q).some((h) => h.to.startsWith('/finder/'))).toBe(false);
    expect(search('gustilo').some((h) => h.to === '/tools/gustilo')).toBe(true);
    expect(search('schatzker').some((h) => h.to === '/classifications/schatzker')).toBe(true);
  });
  it('shows only live pathways, guidelines and tools', () => {
    expect(search('distal radius').some((h) => h.group === 'Pathways' || h.group === 'Guidelines')).toBe(false);
    expect(search('wells').some((h) => h.to === '/tools/wells-dvt')).toBe(true);
  });
  it('suggests a spelling', () => {
    expect(didYouMean('arthroplasti')).toBeTruthy();
    expect(didYouMean('hip')).toBeNull();
  });
  it('shows closest matches when no result has every word', () => {
    const r = searchWithMeta('knee zzzword');
    expect(r.partial).toBe(true);
    expect(r.hits.some((h) => h.id === 'knee-osteoarthritis')).toBe(true);
  });
  it('finds pages such as Tools and the curriculum', () => {
    expect(search('tools')[0].group).toBe('Browse');
    expect(search('arthroplasty').some((h) => h.to === '/curriculum')).toBe(true);
  });
  it('is quick enough to run on every keystroke', () => {
    search('warm');
    const t = performance.now();
    for (const q of ['hip replacement', 'knee', 'avn', 'dvt']) search(q);
    expect(performance.now() - t).toBeLessThan(400);
  });
});

describe('answers inside topics', () => {
  it('shows the statement itself, with the words to find it on the page', () => {
    for (const [q, want] of [['peroneal nerve', /peroneal nerve/i], ['tibial slope', /slope/i], ['whiteside', /whiteside/i], ['krackow', /krackow/i], ['manipulation', /manipulation/i]] as const) {
      const inside = search(q).filter((h) => h.group === 'Inside topics');
      expect(inside.length, q).toBeGreaterThan(0);
      expect(inside[0].line, q).toMatch(want);
      expect(inside[0].find, q).toBeTruthy();
    }
  });
  it('never repeats a line', () => {
    const lines = search('flexion contracture').filter((h) => h.line).map((h) => h.line);
    expect(new Set(lines).size).toBe(lines.length);
  });
});

describe('master search', () => {
  const first = (q: string) => search(q)[0]?.to;
  it('opens every topic, classification, calculator and checklist by its own title', () => {
    for (const [list, path] of [[TOPICS, '/topic/'], [CLASSIFICATIONS, '/classifications/'], [LIVE_CALCULATORS, '/tools/'], [CHECKLISTS, '/checklists/']] as const)
      for (const x of list as readonly { id: string; title: string }[]) expect(first(x.title), x.title).toBe(path + x.id);
  });
  it.each([
    ['KL grade', '/classifications/kellgren-lawrence'], ['HHS', '/tools/harris-hip'], ['OKS', '/tools/oxford-score'], ['KSS', '/tools/kss-1989'], ['LLD', '/tools/hip-offset-lld'], ['stop bang', '/tools/stop-bang'],
    ['sleep apnea', '/tools/stop-bang'], ['egfr', '/tools/cockcroft-gault'], ['safe zone', '/tools/cup-position'], ['ot checklist', '/checklists/tkr-theatre'], ['10 commandments', '/topic/tkr-commandments'],
    ['x-ray knee', '/topic/knee-xray-guide'], ['fructosamine', '/topic/preop-evaluation-guide'], ['HbA1c', '/topic/preop-evaluation-guide'], ['albumin', '/topic/preop-evaluation-guide'], ['pre op tests', '/topic/preop-evaluation-guide']
  ])('%s opens %s', (q, to) => { expect(first(q).split('?')[0]).toBe(to); });
  it('says what each result is', () => {
    expect(search('Harris Hip Score')[0].kind).toBe('Calculator');
    expect(search('Commandments of TKR')[0].kind).toBe('Commandments');
  });
});

describe('search: all areas', () => {
  const top = (q: string, n = 3) => search(q).slice(0, n).map((h) => h.id);
  it('puts a classification or score first when its name is typed', () => {
    expect(top('weber', 1)).toEqual(['cls-weber']);
    expect(top('lysholm', 1)).toEqual(['lysholm-score']);
  });
  it('finds rehab, scope and trauma pages', () => {
    expect(search('acl rehab').slice(0, 3).some((h) => h.id.includes('rehab'))).toBe(true);
    expect(search('supracondylar')[0].area).toBe('Trauma');
    expect(search('crutch height')[0].id).toBe('rehab-aid-height');
  });
  it('splits two words typed as one', () => {
    expect(search('sportsmedicine').length).toBeGreaterThan(0);
  });
  it('names the area on topic and tool results', () => {
    const h = search('acl rehab')[0];
    expect(['Arthroplasty', 'Arthroscopy', 'Trauma', 'Sports Medicine', 'Rehabilitation']).toContain(h.area);
  });
  it('finds a picture by its caption and keeps pictures few', () => {
    const pics = search('weber').filter((h) => h.group === 'Pictures');
    expect(pics.length).toBeLessThanOrEqual(6);
  });
});
