type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true,
  viewBox: "0 0 24 24",
};

/** Diagonal arrow. Mirrored in RTL so it always points "forward". */
export function ArrowUpRight({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={`${className} rtl:-scale-x-100`}>
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  );
}

export function ArrowSide({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={`${className} rtl:-scale-x-100`}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MapPin({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
      <path d="M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </svg>
  );
}

export function Phone({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function Clock({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 7v5h4" />
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    </svg>
  );
}

export function Plane({ className = "size-6" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M2 16l20-7-3-2-7 2-5-4-2 1 3 5-4 1-2-1-1 1 3 3Z" />
      <path d="M3 21h18" />
    </svg>
  );
}

export function Send({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={`${className} rtl:-scale-x-100`}>
      <path d="M21 3 3 10l7 3 3 7 8-17ZM10 13l5-5" />
    </svg>
  );
}

export function Close({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function Chevron({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={`${className} rtl:-scale-x-100`}>
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

/** Instagram glyph. Brand marks keep their round details; they are never mirrored. */
export function Instagram({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** TikTok glyph: the note, drawn in the same line weight as the other marks. */
export function TikTok({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M13.5 3v12.2a4.3 4.3 0 1 1-4.3-4.3" />
      <path d="M13.5 3c.3 3.2 2.6 5.3 6 5.5" />
    </svg>
  );
}

export function Plus({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Minus({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14" />
    </svg>
  );
}

/** A lidded box, for the Party Boxes tab. */
export function BoxIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3 8h18v4H3zM5 12v8h14v-8M10 15h4" />
    </svg>
  );
}

export function MenuIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3" />
    </svg>
  );
}

/** WhatsApp glyph: speech bubble with handset. */
export function WhatsApp({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z" />
      <path d="M9 8.5c.2-.6.6-.9 1-.9h.5l1 2.1-.7.9c.5 1 1.3 1.8 2.3 2.3l.9-.7 2.1 1v.5c0 .4-.3.8-.9 1-2.6.5-6.9-3.7-6.2-6.2Z" />
    </svg>
  );
}
