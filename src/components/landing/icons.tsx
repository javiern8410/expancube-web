import type { SVGProps } from "react";

const base = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IconMail = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);
export const IconCalendar = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M8 3v4M16 3v4M3.5 10h17" />
  </svg>
);
export const IconLinkedin = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M8 10.5V16M8 7.5v.01M12 16v-3.2c0-1.4.9-2.3 2-2.3s2 .9 2 2.3V16M12 10.5V16" />
  </svg>
);
export const IconWhatsapp = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z" />
    <path d="M9 9.2c0 3 2.8 5.8 5.8 5.8l1.2-1.4-1.8-1-1 .7a4 4 0 0 1-2.5-2.5l.7-1-1-1.8L9 9.2z" />
  </svg>
);
export const IconClock = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
export const IconPlus = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <svg aria-hidden="true" {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
