/** Контур зірочки з лого: чотири тонкі промені навколо точки 0 0, радіус 16. */
export const sparklePath = "M0 -16Q2 -2 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z";

/** Анімована зірочка «нова ідея» (клас `site-logo-sparkle` у `globals.css`). Лише прикраса. */
export function Sparkle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="-16 -16 32 32" className={`overflow-visible fill-highlight ${className}`}>
      <path d={sparklePath} className="site-logo-sparkle" />
    </svg>
  );
}
