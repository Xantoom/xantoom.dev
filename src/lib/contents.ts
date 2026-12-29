/**
 * Marks the link of the section being read in a table of contents (`aria-current="true"`), on the page's scroll or a
 * scrolling container's. The design system shipped this as `contents()` until 0.24.0; this site is its only user.
 */
export function markContents(nav: HTMLElement): void {
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    .map((link) => [link, document.getElementById(decodeURIComponent(link.hash.slice(1)))] as const)
    .filter((pair): pair is readonly [HTMLAnchorElement, HTMLElement] => pair[1] !== null);
  if (links.length === 0) return;
  let frame = 0;
  let shown: (typeof links)[number] | undefined;
  let lockedUntil = 0;

  const setActive = (next: (typeof links)[number]) => {
    if (next === shown) return;
    shown = next;
    for (const [link] of links) link.setAttribute("aria-current", String(link === next[0]));
  };

  for (const pair of links) {
    pair[0].addEventListener("click", () => {
      lockedUntil = performance.now() + 650;
      setActive(pair);
    });
  }

  const update = (scroller: Element | Document) => {
    frame = 0;
    if (performance.now() < lockedUntil) return;
    const box =
      scroller instanceof Element
        ? scroller.getBoundingClientRect()
        : { top: 0, height: innerHeight };
    const end =
      scroller instanceof Element
        ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2
        : innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let current = links[0]!;
    for (const pair of links)
      if (pair[1].getBoundingClientRect().top - box.top <= box.height / 4) current = pair;
    if (end) current = links.at(-1)!;
    setActive(current);
  };
  addEventListener(
    "scroll",
    (event) => {
      const scroller = event.target === document ? document : (event.target as Element);
      if (!frame && (scroller === document || scroller.contains(links[0]![1])))
        frame = requestAnimationFrame(() => update(scroller));
    },
    { capture: true, passive: true },
  );
  update(document);
}
