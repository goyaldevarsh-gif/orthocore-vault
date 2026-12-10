/**
 * Backend adapter (pattern from ObGynVault). Pages talk only to this interface.
 * With no Firebase config the app runs fully on-device: verify checks stay local.
 */
export type Role = 'reader' | 'editor' | 'admin';
export type ReviewStatus = 'draft' | 'in_review' | 'changes_requested' | 'verified';
export type CheckVerdict = 'matches' | 'problem';

export interface BackendUser { id: string; email: string | null; name: string | null }

export interface ReviewRecord { slug: string; status: ReviewStatus; comment: string | null; reviewerName: string | null; at: string }

export interface ReaderCheck { slug: string; uid: string; verdict: CheckVerdict; note: string | null; name: string | null; at: string }

export interface Backend {
  onUser(cb: (u: BackendUser | null) => void): () => void;
  sendEmailLink(email: string): Promise<string | null>;
  signInWithGoogle(): Promise<string | null>;
  signOut(): Promise<void>;
  getRole(u: BackendUser): Promise<Role>;
  listReviews(): Promise<ReviewRecord[]>;
  listReaderChecks(): Promise<ReaderCheck[]>;
  setReaderCheck(c: { slug: string; uid: string; verdict: CheckVerdict; note: string | null; name: string | null }): Promise<string | null>;
  addReview(r: { slug: string; status: ReviewStatus; comment: string | null; reviewerId: string; reviewerName: string | null }): Promise<string | null>;
  aiReady: boolean;
  askAI(question: string, system: string): Promise<{ text: string } | { error: string }>;
}
