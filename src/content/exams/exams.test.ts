import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { EXAMS, EXAM_MAP, examForTopic } from '.';
import { REF_MAP, TOPIC_MAP } from '..';
import { relatedLinks } from '../related';
import { search } from '../../lib/search';

describe('examination guides', () => {
  it('ids are unique and every guide points at a real full topic', () => {
    expect(new Set(EXAMS.map((e) => e.id)).size).toBe(EXAMS.length);
    for (const e of EXAMS) {
      expect(TOPIC_MAP[e.topic]?.status, e.id).toBe('full');
      for (const t of e.alsoTopics ?? []) expect(TOPIC_MAP[t], `${e.id}→${t}`).toBeTruthy();
    }
  });
  it('every test has the full card: steps, positive finding, meaning, next step, pitfall, quick line', () => {
    for (const e of EXAMS) {
      expect(new Set(e.tests.map((t) => t.id)).size, e.id).toBe(e.tests.length);
      for (const t of e.tests) {
        const k = `${e.id}:${t.id}`;
        expect(t.steps.length, k).toBeGreaterThanOrEqual(2);
        expect(t.positive, k).toBeTruthy();
        expect(t.means.length, k).toBeGreaterThan(0);
        expect(t.next.length, k).toBeGreaterThan(0);
        expect(t.pitfalls.length, k).toBeGreaterThan(0);
        expect(t.quick.finding && t.quick.meaning && t.quick.next, k).toBeTruthy();
        expect(t.quick.finding.length, `${k} quick finding too long`).toBeLessThan(260);
        expect(REF_MAP[t.ref], `${k} ref`).toBeTruthy();
        if (t.accuracy) expect(REF_MAP[t.accuracy.ref], `${k} accuracy ref`).toBeTruthy();
      }
    }
  });
  it('every figure exists and carries a Courtesy credit; every guide lists its gaps and checks', () => {
    for (const e of EXAMS) {
      expect(e.verify.length, e.id).toBeGreaterThan(0);
      for (const r of e.refs) expect(REF_MAP[r], `${e.id} ref ${r}`).toBeTruthy();
      for (const t of e.tests) for (const f of t.figures ?? []) {
        expect(f.credit, f.src).toMatch(/^Courtesy: /);
        expect(existsSync(`public/${f.src}`), f.src).toBe(true);
      }
    }
  });
  it('topics link to their guide, and search finds guides by test name', () => {
    expect(examForTopic('acl-injury').map((e) => e.id)).toContain('acl-examination');
    expect(relatedLinks('knee-osteoarthritis').some((l) => l.kind === 'exam')).toBe(true);
    expect(EXAM_MAP['hip-examination']).toBeTruthy();
    expect(search('lachman').some((h) => h.group === 'Examination')).toBe(true);
    expect(search('trendelenburg').some((h) => h.to === '/exam/hip-examination')).toBe(true);
  });
});
