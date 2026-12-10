export default function Eyebrow({
  children,
  tone = "purple",
}: {
  children: React.ReactNode;
  tone?: "purple" | "gold";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${
        tone === "purple" ? "text-purple-bright" : "text-gold"
      }`}
    >
      <span className="hairline-gold w-6" style={{ background: "currentColor" }} />
      {children}
    </span>
  );
}
