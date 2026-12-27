import styles from './HeroGraphic.module.css';

/** Composição modular: blocos independentes ligados a um núcleo comum. Decorativa. */
export function HeroGraphic() {
  return (
    <svg className={styles.graphic} viewBox="0 0 480 440" aria-hidden focusable="false">
      <defs>
        <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" className={styles.dot} />
        </pattern>
      </defs>
      <rect width="480" height="440" rx="20" className={styles.panel} />
      <rect x="23" y="19" width="436" height="404" fill="url(#hero-grid)" />

      <path
        className={styles.wire}
        d="M128 120H180a12 12 0 0 1 12 12v40M352 104h-40a12 12 0 0 0-12 12v56M128 332h44a12 12 0 0 0 12-12v-52M368 320h-56a12 12 0 0 1-12-12v-40"
      />

      {/* Núcleo: o símbolo da marca ampliado */}
      <g transform="translate(172 148) scale(4.5)">
        <path
          className={styles.core}
          d="M15 2v7h-2a4 4 0 0 0-4 4v2H2v-2A11 11 0 0 1 13 2zM2 17h7v2a4 4 0 0 0 4 4h2v7h-2A11 11 0 0 1 2 19zM23 17h7v2a11 11 0 0 1-11 11h-2v-7h2a4 4 0 0 0 4-4z"
        />
        <path className={styles.accent} d="M17 2h13v13H17z" />
      </g>

      <g className={styles.module}>
        <rect x="48" y="84" width="80" height="72" rx="12" />
        <rect x="352" y="68" width="80" height="72" rx="12" />
        <rect x="48" y="296" width="80" height="72" rx="12" />
        <rect x="368" y="284" width="64" height="72" rx="12" />
      </g>
      <g className={styles.glyph}>
        <path d="M76 108l-12 12 12 12M100 108l12 12-12 12" />
        <path d="M374 86h16v16h-16zM394 106h16v16h-16z" />
        <path d="M70 332h36M94 320l12 12-12 12" />
        <path d="M388 308h24M388 320h24M388 332h14" />
      </g>
    </svg>
  );
}
