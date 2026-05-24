type OfficialSealProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: { box: "h-8 w-8", text: "text-[10px]" },
  md: { box: "h-10 w-10", text: "text-xs" },
  lg: { box: "h-14 w-14", text: "text-base" },
};

export function OfficialSeal({ className = "", size = "md" }: OfficialSealProps) {
  const dimensions = sizeMap[size];

  return (
    <span
      className={`inline-flex ${dimensions.box} shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm ring-1 ring-slate-200 ${className}`}
      aria-hidden="true"
    >
      <span className={`${dimensions.text} font-heading font-extrabold tracking-tight`}>DD</span>
    </span>
  );
}
