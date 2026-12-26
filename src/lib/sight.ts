export function onSight(
  node: Element,
  change: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
): () => void {
  const observer = new IntersectionObserver((entries) => change(entries[entries.length - 1]), options);
  observer.observe(node);
  return () => observer.disconnect();
}
