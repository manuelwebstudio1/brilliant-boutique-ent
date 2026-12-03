export function Ticker() {
  const phrase =
    "Sneakers in Tarkwa  ·  Streetwear  ·  Hoodies  ·  Accessories  ·  Brilliant Boutique  ·  Nsuta Road  ·  ";
  return (
    <div className="overflow-hidden border-y border-line bg-ink py-4">
      <div className="ticker-track flex w-max text-[11px] uppercase tracking-[0.38em] text-mist">
        <span className="px-4">{phrase.repeat(8)}</span>
        <span className="px-4">{phrase.repeat(8)}</span>
      </div>
    </div>
  );
}
