import type { ReactNode } from "react";

export type IconName =
  | "bronze"
  | "silver"
  | "gold"
  | "pick"
  | "form"
  | "paths"
  | "mail"
  | "seal"
  | "post"
  | "school"
  | "users"
  | "mic"
  | "book"
  | "flag"
  | "check";

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Medal({ rings }: { rings: number }) {
  return (
    <>
      <circle cx="12" cy="9" r="5.2" />
      <path d="M9.2 13.4 8 20.5l4-2.1 4 2.1-1.2-7.1" />
      {Array.from({ length: rings }, (_, index) => (
        <circle key={index} cx="12" cy="9" r={2.1 - index * 0.7} />
      ))}
    </>
  );
}

const bodies: Record<IconName, ReactNode> = {
  bronze: <Medal rings={1} />,
  silver: <Medal rings={2} />,
  gold: (
    <>
      <Medal rings={1} />
      <path d="M12 6.6v4.8M9.6 9h4.8" />
    </>
  ),
  pick: (
    <>
      <path d="M4 7h16M4 12h16M4 17h10" />
      <circle cx="18" cy="17" r="2" />
    </>
  ),
  form: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  paths: (
    <>
      <path d="M5 6h6a4 4 0 0 1 0 8H9" />
      <path d="M19 18H13a4 4 0 0 1 0-8h2" />
      <path d="m8 12 2 2 2-2" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  seal: (
    <>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.2v1.6M12 19.2v1.6M3.2 12h1.6M19.2 12h1.6" />
    </>
  ),
  post: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M3.5 10h17" />
      <path d="M8 14h4" />
    </>
  ),
  school: (
    <>
      <path d="m3 10 9-5 9 5-9 5-9-5Z" />
      <path d="M7 12.2V17c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-4.8" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="2.4" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.5 18.5c.6-2.4 2.4-3.7 4.5-3.7s3.9 1.3 4.5 3.7" />
      <path d="M14 14.8c1.6 0 3 .9 3.6 2.7" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M7 11a5 5 0 0 0 10 0M12 16v4M9 20h6" />
    </>
  ),
  book: (
    <>
      <path d="M5 5.5h6.2A2.8 2.8 0 0 1 14 8.3V19a2.4 2.4 0 0 0-2.4-2.4H5Z" />
      <path d="M19 5.5h-6.2A2.8 2.8 0 0 0 10 8.3V19a2.4 2.4 0 0 1 2.4-2.4H19Z" />
    </>
  ),
  flag: (
    <>
      <path d="M6 20.5V4" />
      <path d="M6 5h9.5l-1.6 3.2L15.5 12H6" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 7.5" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="sp-icon" aria-hidden="true" {...common}>
      {bodies[name]}
    </svg>
  );
}
