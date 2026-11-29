import Link from "next/link";
import type { CategorySlug } from "@/lib/categories";

type Props = {
  category: CategorySlug;
  label: string;
  className?: string;
};

export function CategoryTag({ category, label, className = "" }: Props) {
  return (
    <Link
      href={`/journal/${category}`}
      className={`text-[11px] font-semibold uppercase tracking-[0.14em] text-accent hover:opacity-80 ${className}`}
    >
      {label}
    </Link>
  );
}
