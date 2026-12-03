import { formatGhs } from "@/lib/brand";

export function PriceTag({
  priceGhs,
  className = "",
}: {
  priceGhs: number | null;
  className?: string;
}) {
  if (priceGhs === null) {
    return <span className={className}>Price on request</span>;
  }
  return <span className={className}>{formatGhs(priceGhs)}</span>;
}
