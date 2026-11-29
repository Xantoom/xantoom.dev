/**
 * Progressive enhancements for article bodies ([data-prose]):
 * - Code blocks as the design system's .x-code (its copy button, wired by copies()), the file name over them
 * - Links that leave the site marked rel="external" (the design system's prose family ends them with an arrow)
 * - Responsive scrollable wrapper for Markdown tables
 * - Clickable section anchors on h2/h3 headings
 * - Native <dialog> lightbox for <Figure> images
 */
import { copies } from "xantoom-design/extras.js";

const ICONS = {
  copy: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></g>',
  check:
    '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/>',
  link: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>',
  close:
    '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6 6 18M6 6l12 12"/>',
};

const svg = (body: string, size = 16) =>
  `<svg class="icon" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;

export function initCodeCopy(): void {
  const prose = document.querySelector<HTMLElement>("[data-prose]");
  if (!prose) return;

  const copyLabel = prose.dataset.copy ?? "Copy code";
  const copiedLabel = prose.dataset.copied ?? "Copied";
  const headingLinkLabel = prose.dataset.headingLink ?? "Copy link to this section";
  const linkCopiedLabel = prose.dataset.linkCopied ?? "Link copied";
  const closeLabel = prose.dataset.close ?? "Close";

  const live = document.createElement("span");
  live.className = "x-visually-hidden";
  live.setAttribute("aria-live", "polite");
  prose.append(live);

  const announce = (message: string) => {
    live.textContent = "";
    requestAnimationFrame(() => {
      live.textContent = message;
    });
  };

  // 1. Code blocks: the design system's .x-code, its copy button outside the scrolling <pre>.
  for (const pre of prose.querySelectorAll<HTMLPreElement>("pre")) {
    if (pre.parentElement?.classList.contains("x-code")) continue;
    const wrapper = document.createElement("div");
    wrapper.className = "x-code";
    pre.parentNode?.insertBefore(wrapper, pre);
    wrapper.append(pre);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "x-button x-code-copy";
    button.dataset.variant = "ghost";
    button.dataset.size = "sm";
    button.dataset.icon = "";
    button.dataset.copied = copiedLabel;
    button.setAttribute("aria-label", copyLabel);
    button.innerHTML = svg(ICONS.copy, 15) + svg(ICONS.check, 15);
    wrapper.append(button);

    const title = pre.dataset.title;
    if (title) {
      const label = document.createElement("p");
      label.className = "code-title";
      label.textContent = title;
      wrapper.before(label);
    }
  }
  copies(prose);

  // External links: the arrow of .x-prose.
  for (const link of prose.querySelectorAll<HTMLAnchorElement>("a[href^='http']")) {
    if (link.origin !== window.location.origin) link.relList.add("external");
  }

  // 2. Wrap plain Markdown tables in a horizontally scrollable container.
  for (const table of prose.querySelectorAll<HTMLTableElement>(":scope > table")) {
    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.tabIndex = 0;
    table.parentNode?.insertBefore(wrap, table);
    wrap.append(table);
  }

  // 3. Clickable section anchors on h2 and h3 headings.
  for (const heading of prose.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id]")) {
    if (heading.querySelector(".x-anchor")) continue;
    const anchor = document.createElement("a");
    anchor.className = "x-anchor";
    anchor.href = `#${heading.id}`;
    anchor.setAttribute("aria-label", headingLinkLabel);
    anchor.title = headingLinkLabel;
    anchor.innerHTML = svg(ICONS.link, 16);
    anchor.addEventListener("click", async (event) => {
      event.preventDefault();
      const url = `${window.location.origin}${window.location.pathname}#${heading.id}`;
      history.replaceState(null, "", `#${heading.id}`);
      heading.scrollIntoView({ behavior: "auto" });
      try {
        await navigator.clipboard.writeText(url);
        anchor.innerHTML = svg(ICONS.check, 16);
        anchor.dataset.copied = "";
        anchor.title = linkCopiedLabel;
        announce(linkCopiedLabel);
        setTimeout(() => {
          anchor.innerHTML = svg(ICONS.link, 16);
          delete anchor.dataset.copied;
          anchor.title = headingLinkLabel;
        }, 1600);
      } catch {
        /* hash still updated */
      }
    });
    heading.append(anchor);
  }

  // 4. One design-system lightbox (x-dialog x-lightbox) for every <Figure>: its picture is the button that opens it.
  const zoomButtons = prose.querySelectorAll<HTMLButtonElement>("[data-figure-zoom]");
  if (zoomButtons.length > 0) {
    const dialog = document.createElement("dialog");
    dialog.className = "x-dialog x-lightbox";
    dialog.setAttribute("closedby", "any");
    const fullImg = document.createElement("img");
    const caption = document.createElement("p");
    caption.className = "lightbox-caption";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "x-button x-dialog-close";
    closeBtn.dataset.variant = "ghost";
    closeBtn.dataset.icon = "";
    closeBtn.setAttribute("aria-label", closeLabel);
    closeBtn.innerHTML = svg(ICONS.close, 18);
    closeBtn.addEventListener("click", () => dialog.close());
    dialog.append(closeBtn, fullImg, caption);
    // Where closedby is not supported yet: a press on the backdrop closes it too.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.body.append(dialog);

    for (const button of zoomButtons) {
      button.addEventListener("click", () => {
        const img = button.querySelector<HTMLImageElement>("img");
        if (!img) return;
        fullImg.src = img.currentSrc || img.src;
        fullImg.alt = img.alt;
        const text =
          button.closest("figure")?.querySelector("figcaption")?.textContent?.trim() ?? "";
        caption.textContent = text;
        caption.hidden = text.length === 0;
        dialog.setAttribute("aria-label", text || img.alt);
        dialog.showModal();
      });
    }
  }
}
