export function anchor(...parts: string[]): string {
  return parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function anchorInView(): string {
  const line = window.innerHeight * 0.4;
  const { hash } = window.location;
  const chosen = hash && document.getElementById(hash.slice(1))?.getBoundingClientRect();
  if (chosen && chosen.top < window.innerHeight && chosen.bottom > 0) return hash;
  const seen = [...document.querySelectorAll<HTMLElement>("main :is(section, article)[id]")]
    .filter((part) => part.getBoundingClientRect().top <= line)
    .at(-1);
  return seen && !seen.dataset.top ? `#${seen.id}` : "";
}
