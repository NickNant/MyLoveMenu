'use client';

import { useState } from 'react';
import { Minus, Plus, Utensils, CupSoda } from 'lucide-react';
import type { MenuItem } from '@/lib/menu-data';
import { formatBaht } from '@/lib/menu-data';

interface MenuCardProps {
  item: MenuItem;
  qty: number;
  noteSummary?: string;
  onChangeQty: (id: number, delta: number) => void;
  onOpenDetail: (item: MenuItem) => void;
}

export default function MenuCard({
  item,
  qty,
  noteSummary,
  onChangeQty,
  onOpenDetail,
}: MenuCardProps) {
  const [imgError, setImgError] = useState(false);
  const isDrink = item.category === 'เครื่องดื่ม';

  return (
    <article className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary/40 transition-colors duration-150 p-3 flex items-center gap-4">
      {/* Clickable thumbnail + info opens dish customization sheet */}
      <button
        type="button"
        onClick={() => onOpenDetail(item)}
        aria-label={`ดูรายละเอียดและปรับแต่ง ${item.name}`}
        className="w-20 h-20 sm:w-24 sm:h-24 rounded overflow-hidden shrink-0 bg-light-surface-container relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        {!imgError ? (
          <img
            src={item.img}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-light-surface-variant text-light-on-surface-variant">
            {isDrink ? (
              <CupSoda className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Utensils className="w-6 h-6" aria-hidden="true" />
            )}
          </div>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-xs text-light-on-surface-variant mb-0.5">
          <span>{item.category}</span>
          {noteSummary && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate text-light-primary font-medium">{noteSummary}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(item)}
          className="text-left block w-full focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="text-[16px] leading-[24px] font-semibold text-light-on-surface truncate">
            {item.name}
          </h3>
        </button>

        <p className="text-[14px] leading-[20px] text-light-on-surface-variant mt-0.5 line-clamp-2">
          {item.desc}
        </p>

        <div className="flex items-center justify-between gap-2 mt-2.5">
          <span className="font-mono text-[14px] font-semibold text-light-secondary tabular-nums">
            {formatBaht(item.price)}
          </span>

          <div className="flex items-center gap-1.5">
            {qty > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => onChangeQty(item.id, -1)}
                  aria-label={`ลดจำนวน ${item.name}`}
                  className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-[14px] font-semibold text-light-on-surface w-6 text-center tabular-nums">
                  {qty}
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => onChangeQty(item.id, 1)}
              aria-label={`เพิ่ม ${item.name}`}
              className={`w-8 h-8 rounded-full border flex items-center justify-center active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                qty > 0
                  ? 'border-light-primary bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  : 'border-light-outline-variant bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
