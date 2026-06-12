import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "gradient";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 rounded-full text-xs font-medium font-mono",
        variant === "default" && "bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border)]",
        variant === "outline" && "border border-[var(--border-muted)] text-[var(--text-muted)]",
        variant === "gradient" && "bg-gradient-to-r from-violet-600 to-sky-500 text-white border-0",
        className
      )}
    >
      {children}
    </span>
  );
}
