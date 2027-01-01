import styles from "./promotions.module.css";

const TONE = {
  bogo: styles.toneBogo,
  free_gift: styles.toneGift,
  progressive_gifts: styles.toneGift,
  mix_match: styles.toneMix,
  bundle_builder: styles.toneBuilder,
  fbt: styles.toneFbt,
  ai_recommendation: styles.toneAi,
  add_on: styles.toneAddon,
  free_shipping: styles.toneShipping,
};

export function PromotionTypeMark({ type }) {
  return (
    <span className={`${styles.mark} ${TONE[type]}`} aria-hidden="true">
      <svg className={styles.markSvg} viewBox="0 0 24 24" fill="none">
        {type === "bogo" ? (
          <>
            <rect
              x="3"
              y="5"
              width="8"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="13"
              y="5"
              width="8"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
        {type === "free_gift" || type === "progressive_gifts" ? (
          <>
            <path
              d="M4 10h16v10H4V10Z"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 10v10M4 14h16"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M8 6c0-1.1.9-2 2-2 1.7 0 2 2 2 2s.3-2 2-2c1.1 0 2 .9 2 2 0 2-4 4-6 4S8 8 8 6Z"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
        {type === "mix_match" ? (
          <>
            <circle
              cx="8"
              cy="8"
              r="3"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <circle
              cx="16"
              cy="16"
              r="3"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M10.5 10.5 13.5 13.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
        {type === "bundle_builder" ? (
          <>
            <rect
              x="3"
              y="4"
              width="18"
              height="5"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="3"
              y="10.5"
              width="18"
              height="4.5"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="3"
              y="16.5"
              width="18"
              height="3.5"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
        {type === "fbt" ? (
          <>
            <rect
              x="3"
              y="7"
              width="8"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="13"
              y="7"
              width="8"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 12h0.01"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </>
        ) : null}
        {type === "ai_recommendation" ? (
          <>
            <path
              d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </>
        ) : null}
        {type === "add_on" ? (
          <>
            <rect
              x="4"
              y="8"
              width="16"
              height="11"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 8v11M4 12h16M12 8c-1.5-3-5-2.5-5 0M12 8c1.5-3 5-2.5 5 0"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
        {type === "free_shipping" ? (
          <>
            <path
              d="M2.5 7h11v8h-11zM13.5 10h4l3 3v2h-7z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <circle
              cx="7"
              cy="17"
              r="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <circle
              cx="17"
              cy="17"
              r="2"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : null}
      </svg>
    </span>
  );
}
