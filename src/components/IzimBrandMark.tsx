import { STORE_NAME } from '../config/storeConfig';

interface IzimBrandMarkProps {
  variant: 'hero' | 'header' | 'footer';
}

/**
 * Symmetric Kyrgyz "Кочкор мүйүз" / "Оймо" geometric ornament in SVG.
 */
function KyrgyzOymoCrest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Central Tunduk diamond */}
      <path
        d="M32 6L37.5 18L32 30L26.5 18L32 6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="18" r="2.2" fill="currentColor" />

      {/* Left Kochkor Muyuz (ram's horn) curls */}
      <path
        d="M26 18C22 18 20.5 11.5 14.5 10.5C9.5 9.7 6 13 6.5 17C7 20.5 10.8 21.5 13 19.2C14.7 17.5 13.7 15 11.8 15.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M26 18C22 18 20.5 24.5 14.5 25.5C9.5 26.3 6 23 6.5 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Right Kochkor Muyuz curls */}
      <path
        d="M38 18C42 18 43.5 11.5 49.5 10.5C54.5 9.7 58 13 57.5 17C57 20.5 53.2 21.5 51 19.2C49.3 17.5 50.3 15 52.2 15.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M38 18C42 18 43.5 24.5 49.5 25.5C54.5 26.3 58 23 57.5 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Outer finial dots */}
      <circle cx="2.5" cy="18" r="1.5" fill="currentColor" />
      <circle cx="61.5" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Wide Kyrgyz "Оюу" ornamental border divider for the Hero title.
 */
function KyrgyzOymoDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left hairline + scroll */}
      <line x1="4" y1="10" x2="88" y2="10" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <path
        d="M108 10C102 10 99 4 93 4C88.5 4 86 7.2 87.5 10C89 12.8 93 12.5 94 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M108 10C102 10 99 16 93 16C88.5 16 86 12.8 87.5 10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Center Kyrgyz diamond medallion */}
      <path
        d="M130 2.5L139 10L130 17.5L121 10L130 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M130 6.2L134 10L130 13.8L126 10L130 6.2Z"
        fill="currentColor"
      />
      <circle cx="114" cy="10" r="1.6" fill="currentColor" />
      <circle cx="146" cy="10" r="1.6" fill="currentColor" />

      {/* Right scroll + hairline */}
      <path
        d="M152 10C158 10 161 4 167 4C171.5 4 174 7.2 172.5 10C171 12.8 167 12.5 166 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M152 10C158 10 161 16 167 16C171.5 16 174 12.8 172.5 10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <line x1="172" y1="10" x2="256" y2="10" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

export function IzimBrandMark({ variant }: IzimBrandMarkProps) {
  if (variant === 'header') {
    return (
      <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
        <KyrgyzOymoCrest className="h-5 w-8 shrink-0 text-[#8C5A3C]" />
        <span className="font-serif-display text-[24px] font-bold uppercase tracking-[0.26em] text-[#181615]">
          {STORE_NAME}
        </span>
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        <KyrgyzOymoCrest className="h-5 w-9 shrink-0 text-[#8C5A3C]" />
        <span className="font-serif-display text-2xl font-bold uppercase tracking-[0.26em] text-[#181615]">
          {STORE_NAME}
        </span>
      </span>
    );
  }

  // Hero showcase lockup with Kyrgyz national "оймо" crest above & ornamental border below
  return (
    <div className="inline-flex flex-col items-start">
      <div className="mb-2 flex items-center gap-2 text-[#8C5A3C]">
        <KyrgyzOymoCrest className="h-7 w-12 shrink-0" />
        <span className="h-[1px] w-12 bg-[#8C5A3C]/50" aria-hidden="true" />
      </div>

      <h1
        className="font-serif-display font-bold uppercase tracking-[0.22em] text-[#181615]"
        style={{ fontSize: 'clamp(3.1rem, 5.4vw, 4.9rem)', lineHeight: 0.95 }}
      >
        {STORE_NAME}
      </h1>

      <KyrgyzOymoDivider className="mt-2.5 h-5 w-56 text-[#8C5A3C] sm:w-64" />
    </div>
  );
}
