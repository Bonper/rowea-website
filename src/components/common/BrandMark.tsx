export type BrandMarkSize = 'header' | 'footer' | 'hero';

const SIZE_CLASSES: Record<BrandMarkSize, string> = {
  header: 'h-9 sm:h-10',
  footer: 'h-11',
  hero: 'h-11 sm:h-12',
};

export function BrandMark({
  className = '',
  size = 'header',
}: {
  className?: string;
  size?: BrandMarkSize;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 overflow-hidden rounded-lg border border-[#10243B]/15 bg-[#001138] dark:border-white/15 ${className}`}
    >
      <img
        src="/assets/logo/rowea-logo-horizontal.png"
        alt="ROWEA"
        width={1280}
        height={300}
        decoding="async"
        className={`${SIZE_CLASSES[size]} w-auto object-contain select-none`}
      />
    </span>
  );
}
