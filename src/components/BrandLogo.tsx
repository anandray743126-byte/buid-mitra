interface BrandLogoProps {
  size?: "sm" | "md";
  tone?: "dark" | "light";
}

export function BrandLogo({ size = "md", tone = "dark" }: BrandLogoProps) {
  const iconSize = size === "sm" ? 30 : 36;
  const textClass =
    size === "sm"
      ? "text-lg font-bold tracking-tight"
      : "text-xl font-bold tracking-tight";
  const nameColor = tone === "light" ? "text-white" : "text-[#14213D]";
  const accentColor = tone === "light" ? "text-[#93C5FD]" : "text-[#2563EB]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={tone === "light" ? "#2563EB" : "#14213D"}
        />
        {/* Friendly building blocks forming a rising roof / digital structure */}
        <rect x="9" y="19" width="9" height="12" rx="2.5" fill="#FFFFFF" />
        <rect
          x="22"
          y="13"
          width="9"
          height="18"
          rx="2.5"
          fill={tone === "light" ? "#DBEAFE" : "#2563EB"}
        />
        <rect x="9" y="11" width="9" height="6" rx="2" fill="#93C5FD" />
        <circle
          cx="26.5"
          cy="9"
          r="2.2"
          fill={tone === "light" ? "#FFFFFF" : "#60A5FA"}
        />
      </svg>
      <span className={`${textClass} ${nameColor}`}>
        Build<span className={accentColor}>Mitra</span>
      </span>
    </span>
  );
}
