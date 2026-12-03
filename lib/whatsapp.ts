import { brand } from "./brand";

export function waLink(message?: string) {
  const base = brand.whatsappUrl;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(name: string, size?: string) {
  const sizeLine = size ? `Selected size: ${size}.` : "I would like to confirm available sizes.";
  return `Hello Brilliant Boutique Enterprise, I would like to enquire about ${name}. ${sizeLine}`;
}

export function productOrderMessage(name: string, size?: string, quantity = 1) {
  const sizeBit = size ? `, size ${size}` : "";
  return `Hello Brilliant Boutique Enterprise, I would like to order ${quantity}x ${name}${sizeBit}. Please confirm availability and total.`;
}

export function cartOrderMessage(
  items: Array<{ name: string; quantity: number; size?: string }>,
) {
  const lines = items.map((item) => {
    const sizeBit = item.size ? ` (size ${item.size})` : "";
    return `• ${item.name}${sizeBit} × ${item.quantity}`;
  });
  return `Hello Brilliant Boutique Enterprise, I would like to confirm this order:\n\n${lines.join(
    "\n",
  )}\n\nPlease confirm availability, sizes and total. Thank you.`;
}

export function generalMessage() {
  return "Hello Brilliant Boutique Enterprise, I would like to know more about your collections.";
}
