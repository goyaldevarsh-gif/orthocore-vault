import { useMemo } from 'react';
import { readableText, termsIn } from '../lib/terms';

/** "Terms used here": every short form and mnemonic on this part, in plain words, so nothing is left unexplained. */
export function TermsBox({ content }: { content: unknown }) {
  const terms = useMemo(() => termsIn(readableText(content)), [content]);
  if (!terms.length) return null;
  return (
    <aside className="terms-box" aria-label="Terms used here">
      <b>Terms used here</b>
      <dl>{terms.map((t) => <div key={t.key}><dt>{t.key}</dt><dd>{t.meaning}</dd></div>)}</dl>
    </aside>
  );
}
