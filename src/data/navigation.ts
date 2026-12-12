import {
  Home,
  BookOpen,
  Sun,
  Moon,
  BedDouble,
  CircleDot,
  HandHeart,
  Trophy,
  Heart,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  to: string
  label: string
  Icon: LucideIcon
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    title: 'الرئيسية',
    items: [{ to: '/', label: 'الرئيسية', Icon: Home }],
  },
  {
    title: 'القرآن',
    items: [{ to: '/quran', label: 'المصحف والقرآن', Icon: BookOpen }],
  },
  {
    title: 'الأذكار والأدعية',
    items: [
      { to: '/adhkar/morning', label: 'أذكار الصباح', Icon: Sun },
      { to: '/adhkar/evening', label: 'أذكار المساء', Icon: Moon },
      { to: '/adhkar/sleep', label: 'أذكار النوم', Icon: BedDouble },
      { to: '/dua', label: 'الأدعية', Icon: HandHeart },
      { to: '/tasbeeh', label: 'السبحة', Icon: CircleDot },
    ],
  },
  {
    title: 'رحلتي',
    items: [{ to: '/achievements', label: 'إنجازاتي', Icon: Trophy }],
  },
  {
    title: 'عن المشروع',
    items: [{ to: '/about', label: 'عن نشوى', Icon: Heart }],
  },
]