import { Laptop, Shirt, Home as HomeIcon, Activity, BookOpen, Sparkles, Package } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** categories.icon in the DB stores a plain string (e.g. "Laptop") — this
 * maps that string to the actual Lucide component so Home.tsx / Category.tsx
 * can render <Icon /> without a giant switch statement in every page. */
const ICON_MAP: Record<string, LucideIcon> = {
  Laptop, Shirt, Home: HomeIcon, Activity, BookOpen, Sparkles, Package,
};

export function resolveIcon(name: string | null | undefined): LucideIcon {
  return (name && ICON_MAP[name]) || Package;
}
