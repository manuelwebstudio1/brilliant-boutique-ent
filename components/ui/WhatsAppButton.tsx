import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export function WhatsAppButton({
  href,
  children,
  className,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "solid" | "ghost" | "line";
}) {
  const styles = {
    solid: "bg-[#25D366] text-ink hover:brightness-110",
    ghost: "bg-transparent text-paper border border-line hover:border-flame",
    line: "bg-paper text-ink hover:bg-flame",
  } as const;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-3 text-[11px] uppercase tracking-[0.22em] transition-colors",
        styles[variant],
        className,
      )}
    >
      <MessageCircle className="size-4" />
      {children}
    </a>
  );
}
