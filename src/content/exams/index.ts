import type { ExamGuide } from './types';
import { hipExam } from './hip';
import { kneeOaExam } from './knee-oa';
import { aclExam } from './acl';
import { shoulderExam } from './shoulder';
import { cervicalExam } from './cervical';
import { lumbarDiscExam } from './lumbar-disc';
import { ctevExam } from './ctev';

export type { ExamGuide, ExamTest, ExamFigure } from './types';
/** Order = how often a resident needs them. */
export const EXAMS: ExamGuide[] = [hipExam, kneeOaExam, aclExam, shoulderExam, cervicalExam, lumbarDiscExam, ctevExam];
export const EXAM_MAP: Record<string, ExamGuide> = Object.fromEntries(EXAMS.map((e) => [e.id, e]));
export const examForTopic = (topicId: string): ExamGuide[] => EXAMS.filter((e) => e.topic === topicId || e.alsoTopics?.includes(topicId));
