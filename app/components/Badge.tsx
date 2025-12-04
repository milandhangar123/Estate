interface BadgeProps {
  type?: "HOT" | "NEW" | "FEATURED" | "REDUCED";
}

export default function Badge({ type = "NEW" }: BadgeProps) {
  const colors: Record<string, string> = {
    HOT: "bg-red-500 dark:bg-red-600",
    NEW: "bg-blue-500 dark:bg-blue-600",
    FEATURED: "bg-amber-500 dark:bg-amber-600",
    REDUCED: "bg-green-500 dark:bg-green-600",
  };

  return (
    <span className={`${colors[type]} text-white px-3 py-1 rounded-full text-xs font-bold absolute top-4 right-4 z-10`}>
      {type}
    </span>
  );
}