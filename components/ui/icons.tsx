// components/icons.tsx
import {
    HomeIcon,
    HeartPulseIcon,
    PackageIcon,     // lucide-react v0.250+ has PackageIcon
  } from 'lucide-react';
  import type { LucideIcon } from 'lucide-react';
  
  export const Icons: Record<string, LucideIcon> = {
    home: HomeIcon,
    medical: HeartPulseIcon,
    food: PackageIcon,
  };
  