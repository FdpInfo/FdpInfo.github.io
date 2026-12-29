export function RemixIcon({ name, active = false }: { name: string; active?: boolean }) {
  return (
    <span className="remix-icon" aria-hidden="true" data-active={active || undefined}>
      <i className={`ri-${name}-line remix-line`} />
      <i className={`ri-${name}-fill remix-fill`} />
    </span>
  );
}
