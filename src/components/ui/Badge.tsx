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
        "inline-block px-2.5 py-[3px] rounded-full text-[11px] font-medium font-mono leading-none",
        variant === "default"  && "bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-muted)]",
        variant === "outline"  && "border border-[var(--border-muted)] text-[var(--text-faint)] hover:border-violet-500/40 hover:text-[var(--text-muted)] transition-colors",
        variant === "gradient" && "gradient-primary text-white border-0",
        className
      )}
    >
      {children}
    </span>
  );
}
