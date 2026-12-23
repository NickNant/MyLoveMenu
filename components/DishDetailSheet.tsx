'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Minus, Plus, Utensils, CupSoda } from 'lucide-react';
import type { MenuItem } from '@/lib/menu-data';
import { SPICE_LEVELS, SWEETNESS_LEVELS, formatBaht } from '@/lib/menu-data';

interface DishDetailSheetProps {
  item: MenuItem | null;
  currentQty: number;
  currentOption?: string;
  currentNote?: string;
  onClose: () => void;
  onSave: (itemId: number, qty: number, option?: string, note?: string) => void;
}

interface DishDetailContentProps {
  item: MenuItem;
  currentQty: number;
  currentOption?: string;
  currentNote?: string;
  onClose: () => void;
  onSave: (itemId: number, qty: number, option?: string, note?: string) => void;
}

function DishDetailContent({
  item,
  currentQty,
  currentOption,
  currentNote,
  onClose,
  onSave,
}: DishDetailContentProps) {
  const defaultOption = currentOption
    ? currentOption
    : item.supportsSpice
      ? 'เผ็ดกลาง'
      : item.supportsSweetness
        ? 'หวานกลาง 50%'
        : '';

  const [qty, setQty] = useState(currentQty > 0 ? currentQty : 1);
  const [option, setOption] = useState(defaultOption);
  const [note, setNote] = useState(currentNote ?? '');
  const [imgError, setImgError] = useState(false);

  const choices = item.supportsSpice
    ? SPICE_LEVELS
    : item.supportsSweetness
      ? SWEETNESS_LEVELS
      : null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-detail-title"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 24, opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md bg-light-surface-container-lowest rounded-t-2xl sm:rounded-lg border border-light-outline-variant overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
    >
      {/* Image Header */}
      <div className="relative h-48 sm:h-52 w-full bg-light-surface-container shrink-0">
        {!imgError ? (
          <img
            src={item.img}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-light-on-surface-variant">
            {item.category === 'เครื่องดื่ม' ? (
              <CupSoda className="w-12 h-12" aria-hidden="true" />
            ) : (
              <Utensils className="w-12 h-12" aria-hidden="true" />
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-lowest shadow-sm"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <span className="text-xs font-medium opacity-95">{item.category}</span>
          <span className="font-mono text-[20px] font-semibold tabular-nums">
            {formatBaht(item.price)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-5 overflow-y-auto">
        <div>
          <h2 id="dish-detail-title" className="text-[20px] leading-[28px] font-semibold text-light-on-surface">
            {item.name}
          </h2>
          <p className="text-[14px] leading-[20px] text-light-on-surface-variant mt-1">
            {item.desc}
          </p>
        </div>

        {choices && (
          <div>
            <p className="text-[14px] font-semibold text-light-on-surface mb-2">
              {item.supportsSpice ? 'เลือกระดับความเผ็ด' : 'เลือกระดับความหวาน'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {choices.map((level) => {
                const active = option === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setOption(level)}
                    className={`py-2 px-3 rounded text-[14px] font-medium border text-center transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <label htmlFor="dish-note" className="block text-[14px] font-semibold text-light-on-surface mb-1.5">
            หมายเหตุถึงครัว (ถ้ามี)
          </label>
          <textarea
            id="dish-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="เช่น ไม่ใส่ผักชี, แยกน้ำจิ้ม, ไข่ดาวไม่สุก"
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary resize-none"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 border border-light-outline-variant rounded px-2 py-1">
          <button
            type="button"
            onClick={() => setQty((prev) => Math.max(0, prev - 1))}
            aria-label="ลดจำนวน"
            className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="font-mono text-[16px] font-semibold w-6 text-center tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((prev) => prev + 1)}
            aria-label="เพิ่มจำนวน"
            className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onSave(item.id, qty, option || undefined, note.trim() || undefined);
            onClose();
          }}
          className="flex-1 py-2.5 px-4 rounded bg-light-primary text-light-on-primary text-[14px] font-semibold hover:bg-light-primary-container transition-colors flex items-center justify-center gap-2"
        >
          {qty === 0 ? (
            <span>นำออกจากตะกร้า</span>
          ) : (
            <>
              <span>{currentQty > 0 ? 'อัปเดตรายการ' : 'เพิ่มลงตะกร้า'}</span>
              <span className="font-mono tabular-nums">{formatBaht(item.price * qty)}</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export default function DishDetailSheet({
  item,
  currentQty,
  currentOption,
  currentNote,
  onClose,
  onSave,
}: DishDetailSheetProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-end sm:items-center justify-center sm:p-4"
          onClick={onClose}
        >
          <DishDetailContent
            key={item.id}
            item={item}
            currentQty={currentQty}
            currentOption={currentOption}
            currentNote={currentNote}
            onClose={onClose}
            onSave={onSave}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
