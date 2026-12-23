'use client';

import type { MenuCategory } from '@/lib/menu-data';
import { MENU_CATEGORIES } from '@/lib/menu-data';

interface CategoryChipsProps {
  activeCategory: MenuCategory;
  onSelect: (category: MenuCategory) => void;
}

export default function CategoryChips({ activeCategory, onSelect }: CategoryChipsProps) {
  return (
    <nav
      aria-label="หมวดหมู่อาหาร"
      className="sticky top-[60px] z-10 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-4 py-2 overflow-x-auto no-scrollbar"
    >
      <div className="flex items-center gap-2 w-max">
        {MENU_CATEGORIES.map((category) => {
          const isSelected = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category)}
              className={`inline-flex items-center px-4 py-1.5 rounded-full text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
