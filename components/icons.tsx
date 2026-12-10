export type IconName =
  | "flame"
  | "heart"
  | "shield"
  | "hands"
  | "music"
  | "globe"
  | "book"
  | "gift"
  | "calendar"
  | "location"
  | "phone"
  | "mail"
  | "clock";

const paths: Record<IconName, string> = {
  flame:
    "M12 2c1 3-2 5-2 8a4 4 0 1 0 8 0c0-1-.5-2-1-3 2 1 3 3 3 6a6 6 0 1 1-12 0c0-4 2-6 4-11Z",
  heart:
    "M12 21s-7.2-4.6-9.7-9.1C.7 8.8 2 5.2 5.4 4.4c2-.5 3.9.3 5.1 1.9a1 1 0 0 0 1.6 0c1.2-1.6 3.1-2.4 5.1-1.9 3.4.8 4.7 4.4 3.1 7.5C19.2 16.4 12 21 12 21Z",
  shield:
    "M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3Z",
  hands:
    "M7 12V6a2 2 0 1 1 4 0v5M11 11V4a2 2 0 1 1 4 0v7M15 11V6a2 2 0 1 1 4 0v6c0 4.4-3.6 8-8 8h-1c-3 0-4.5-1-6-3l-3-4.2a1.7 1.7 0 0 1 2.6-2.1L7 14",
  music:
    "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.3 2.5 3.5 5.6 3.5 9s-1.2 6.5-3.5 9c-2.3-2.5-3.5-5.6-3.5-9S9.7 5.5 12 3Z",
  book:
    "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5A2.5 2.5 0 0 0 17.5 21H6.5A2.5 2.5 0 0 1 4 18.5v-13Zm0 13A2.5 2.5 0 0 1 6.5 16H20",
  gift:
    "M20 12v9H4v-9M2 7h20v5H2V7Zm10 14V7M12 7c-1-4-6-4-6-1 0 1.5 1.5 1 6 1Zm0 0c1-4 6-4 6-1 0 1.5-1.5 1-6 1Z",
  calendar:
    "M8 2v4M16 2v4M3.5 9h17M4 5h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
  location:
    "M12 22s7-7.4 7-12.5A7 7 0 1 0 5 9.5C5 14.6 12 22 12 22Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  phone:
    "M4 5c0 9 6 15 15 15l2-4-5-2-1.5 2C11.5 14.5 9.5 12.5 8 10l2-1.5-2-5-4 1.5Z",
  mail: "M3 5h18v14H3V5Zm0 0 9 7 9-7",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
};

export default function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
