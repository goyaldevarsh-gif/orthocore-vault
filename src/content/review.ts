import type { Review } from './types';

/** Date the phase-1 content was written. Update when a topic is revised. */
export const CONTENT_DATE = '2026-12-04';

/** Default review state: written from cited sources, awaiting consultant review. */
export const DRAFT: Review = { status: 'draft', updated: CONTENT_DATE };
