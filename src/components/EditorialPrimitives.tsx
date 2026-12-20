import Image from "next/image";

interface EditorialMonogramProps {
  size?: "hero" | "closing";
  priority?: boolean;
  className?: string;
}

export function EditorialMonogram({
  size = "hero",
  priority = false,
  className = "",
}: EditorialMonogramProps) {
  const dimensions =
    size === "hero"
      ? "h-[116px] w-[116px] -my-[18px]"
      : "h-[104px] w-[104px] -my-[16px]";

  return (
    <div
      className={`relative mx-auto flex shrink-0 items-center justify-center ${dimensions} ${className}`}
    >
      <Image
        src="/brand/monogram-mj.webp"
        alt="Monograma MJ de María José"
        fill
        priority={priority}
        loading="eager"
        decoding="sync"
        sizes="120px"
        className="object-contain select-none"
      />
    </div>
  );
}

interface GoldDividerProps {
  className?: string;
  lineWidthClass?: string;
}

export function GoldDivider({
  className = "",
  lineWidthClass = "w-[68px]",
}: GoldDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className={`h-px bg-gold-champagne ${lineWidthClass}`} />
      <GoldDiamond size="sm" />
      <span className={`h-px bg-gold-champagne ${lineWidthClass}`} />
    </div>
  );
}

interface GoldDiamondProps {
  size?: "sm" | "md";
  className?: string;
}

export function GoldDiamond({
  size = "md",
  className = "",
}: GoldDiamondProps) {
  const dimensions = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`shrink-0 text-gold-antique ${dimensions} ${className}`}
      fill="currentColor"
    >
      <path d="M6 0.6L8.2 3.8L11.4 6L8.2 8.2L6 11.4L3.8 8.2L0.6 6L3.8 3.8Z" />
    </svg>
  );
}
