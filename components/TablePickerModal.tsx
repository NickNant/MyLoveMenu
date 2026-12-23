'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { TABLE_OPTIONS } from '@/lib/menu-data';

interface TablePickerModalProps {
  open: boolean;
  currentTable: string;
  onClose: () => void;
  onSelect: (table: string) => void;
}

export default function TablePickerModal({
  open,
  currentTable,
  onClose,
  onSelect,
}: TablePickerModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="table-picker-title"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-xl"
          >
            <header className="flex items-center justify-between mb-4">
              <h2 id="table-picker-title" className="text-[16px] font-semibold text-light-on-surface">
                เลือกหมายเลขโต๊ะ
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่าง"
                className="p-1 rounded-full text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div className="grid grid-cols-4 gap-2">
              {TABLE_OPTIONS.map((tbl) => {
                const active = tbl === currentTable;
                return (
                  <button
                    key={tbl}
                    type="button"
                    onClick={() => {
                      onSelect(tbl);
                      onClose();
                    }}
                    className={`h-11 rounded font-mono text-[15px] font-semibold tabular-nums border transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {tbl}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
