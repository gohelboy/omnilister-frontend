import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

export function StatCard({
  label,
  value,
  variant = "default",
  className,
}: StatCardProps) {
  const variants = {
    default: "bg-stone-50 border-stone-200",
    success: "bg-green-50 border-green-100",
    warning: "bg-amber-50 border-amber-100",
    danger: "bg-red-50 border-red-100",
    info: "bg-blue-50 border-blue-100",
  };

  const valueColors = {
    default: "text-stone-900",
    success: "text-green-700",
    warning: "text-amber-700",
    danger: "text-red-700",
    info: "text-blue-700",
  };

  return (
    <div className={cn("p-4 rounded-lg border", variants[variant], className)}>
      <div
        className={cn("text-2xl font-semibold mb-0.5", valueColors[variant])}
      >
        {value}
      </div>
      <div className="text-xs font-medium text-stone-500 uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}
