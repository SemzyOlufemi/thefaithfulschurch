export default function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 58V30C8 15.6406 18.7452 4 32 4C45.2548 4 56 15.6406 56 30V58"
        stroke="#C9A227"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M20 58V32C20 22.6112 25.3726 15 32 15C38.6274 15 44 22.6112 44 32V58"
        stroke="#C9A227"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M32 15C29.5 20 28 24.5 32 30C36 24.5 34.5 20 32 15Z"
        fill="#C9A227"
      />
    </svg>
  );
}
