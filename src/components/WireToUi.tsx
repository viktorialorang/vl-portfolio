export type WireToUiProps = {
  /** Лише розташування в макеті. */
  className?: string;
};

/**
 * Анімація для головного екрана: каркас (wireframe) стає готовим інтерфейсом, курсор натискає кнопку,
 * зʼявляється підтвердження. Малює, як працює UX/UI-дизайнер: від структури до рішення.
 * Рух задають класи `wire-to-ui-*` у `globals.css`; за вимкненого руху показується готовий екран.
 */
export function WireToUi({ className }: WireToUiProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 420"
      fill="none"
      className={`wire-to-ui ${className ?? ""}`}
    >
      {/* Картка екрана */}
      <rect x="2" y="2" width="296" height="416" rx="28" className="fill-surface stroke-line" strokeWidth="2" />

      {/* Каркас: пунктирні контури */}
      <g className="wire-to-ui-wire stroke-ink-muted" strokeWidth="1.5" strokeDasharray="5 5">
        <rect x="24" y="32" width="96" height="12" rx="6" />
        <circle cx="262" cy="38" r="12" />
        <rect x="24" y="64" width="252" height="140" rx="20" />
        <rect x="24" y="224" width="180" height="14" rx="7" />
        <rect x="24" y="250" width="252" height="8" rx="4" />
        <rect x="24" y="268" width="200" height="8" rx="4" />
        <rect x="24" y="308" width="252" height="48" rx="12" />
      </g>

      {/* Готовий інтерфейс */}
      <g className="wire-to-ui-ui">
        <rect x="24" y="32" width="96" height="12" rx="6" className="fill-ink" />
        <circle cx="262" cy="38" r="12" className="fill-accent-soft" />
        <rect x="24" y="64" width="252" height="140" rx="20" className="fill-accent-soft" />
        <circle cx="216" cy="106" r="16" className="fill-highlight" />
        <path d="M24 204 L96 130 L152 180 L196 146 L276 204 Z" className="fill-accent" />
        <rect x="24" y="224" width="180" height="14" rx="7" className="fill-ink" />
        <rect x="24" y="250" width="252" height="8" rx="4" className="fill-ink-muted" />
        <rect x="24" y="268" width="200" height="8" rx="4" className="fill-ink-muted" />
      </g>

      {/* Кнопка: у каркасі вона вже є пунктиром, у готовому вигляді з заливкою */}
      <g className="wire-to-ui-button">
        <g className="wire-to-ui-ui">
          <rect x="24" y="308" width="252" height="48" rx="12" className="fill-accent" />
          <text
            x="150"
            y="338"
            textAnchor="middle"
            className="fill-surface font-sans text-control font-semibold"
            style={{ fontSize: 16 }}
          >
            Book now
          </text>
        </g>
      </g>

      {/* Підтвердження після натискання */}
      <g className="wire-to-ui-toast">
        <rect x="24" y="368" width="252" height="36" rx="12" className="fill-accent-soft" />
        <path d="M44 386 L50 392 L60 380" className="stroke-accent" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="72" y="391" className="fill-ink font-sans font-medium" style={{ fontSize: 14 }}>
          Booking confirmed
        </text>
      </g>

      {/* Курсор */}
      <path
        d="M0 0 L0 18 L5 14 L9 22 L12 20.5 L8 13 L15 13 Z"
        className="wire-to-ui-cursor fill-ink stroke-surface"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
