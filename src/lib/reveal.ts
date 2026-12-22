/** Letters and digits only, so that markup, punctuation and line breaks do not matter. */
const squash = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '');

/** The innermost element that holds the words. */
function locate(root: HTMLElement, want: string): Element | undefined {
  let el: Element | undefined;
  for (const x of root.querySelectorAll('p, li, tr, td, th, b, span, small, figcaption, summary, div')) {
    if (!squash(x.textContent ?? '').includes(want)) continue;
    if (el && !el.contains(x)) break;
    el = x;
  }
  return el;
}

/** Finds a statement on the page, opens what hides it, scrolls to it and marks it. False when it is not there. */
export async function reveal(root: HTMLElement, text: string): Promise<boolean> {
  const want = squash(text).slice(0, 120);
  if (want.length < 3) return false;
  let el = locate(root, want);
  // Only one tab of a release ladder is on the page at a time: look behind the others.
  for (const tab of el ? [] : root.querySelectorAll<HTMLElement>('.ld-tabs [role="tab"]')) {
    tab.click();
    await new Promise((r) => setTimeout(r, 0));
    if ((el = locate(root, want))) break;
  }
  if (!el) return false;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details') ?? null) d.open = true;
  el.closest<HTMLElement>('button[aria-expanded="false"]')?.click();
  const row = el.closest('tr, li') ?? el;
  root.querySelectorAll('.found').forEach((x) => x.classList.remove('found'));
  row.classList.add('found');
  row.scrollIntoView({ behavior: 'instant', block: 'center' });
  return true;
}
